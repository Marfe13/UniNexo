-- =============================================================================
-- UNINEXO SCHEMA v2 — Sincronizado con el frontend (Profile.jsx, Services.jsx,
-- Marketplace.jsx, ProductDetails.jsx, ServiceDetails.jsx)
--
-- CAMBIOS RESPECTO A v1:
--   [1] usuarios           → +foto_perfil, +foto_portada, +bio
--   [2] usuarios           → rating_avg protegido con trigger (no editable directo)
--   [3] servicios_freelance → +url_portada, disponibilidad TEXT
--   [4] productos_marketplace → +materia
--   [5] notificaciones     → tabla nueva (campana con badge en navbar)
--   [6] imagenes_publicacion → comentario de límite 6 por publicación (RF-006/007)
-- =============================================================================


-- =============================================================================
-- 1. INSTITUCIONES
-- =============================================================================
CREATE TABLE instituciones (
    id                  SERIAL PRIMARY KEY,
    nombre              VARCHAR(150) NOT NULL,
    dominio_autorizado  VARCHAR(50)  NOT NULL UNIQUE -- ej: 'pucv.cl' (RNF-016)
);


-- =============================================================================
-- 2. USUARIOS
-- [CAMBIO 1] +foto_perfil:   URL del avatar circular (Profile.jsx columna izq.)
-- [CAMBIO 1] +foto_portada:  URL del banner azul superior (Profile.jsx)
-- [CAMBIO 1] +bio:           Texto libre de presentación (Profile.jsx columna izq.)
-- [CAMBIO 2] rating_avg:     Sigue existiendo pero es SOLO escritura por trigger.
--                            Se protege con comentario; la app no debe escribirlo
--                            directamente. Ver trigger trg_actualizar_rating_avg.
-- =============================================================================
CREATE TABLE usuarios (
    id               SERIAL PRIMARY KEY,
    institucion_id   INT,
    nombre           VARCHAR(100) NOT NULL,
    email            VARCHAR(150) NOT NULL UNIQUE,
    password_hash    VARCHAR(255) NOT NULL,               -- Bcrypt (RNF-001)
    carrera          VARCHAR(100) NOT NULL,               -- Mostrado en Profile + tarjetas de Services
    pais             VARCHAR(50)  DEFAULT 'Chile',
    fecha_nacimiento DATE,
    bio              TEXT,                                -- [NUEVO] "Estudiante apasionado por..."
    foto_perfil      TEXT,                               -- [NUEVO] URL avatar circular
    foto_portada     TEXT,                               -- [NUEVO] URL banner de perfil
    rating_avg       NUMERIC(3,1) DEFAULT 0.0,           -- Calculado por trigger (RF-032). NO editar directo.
    fecha_registro   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_usuario_institucion FOREIGN KEY (institucion_id)
        REFERENCES instituciones(id)
);

-- Trigger: recalcula rating_avg en usuarios cuando se inserta/actualiza/borra
-- una calificación. Así el campo siempre está en sync sin lógica en la app.
CREATE OR REPLACE FUNCTION fn_actualizar_rating_avg()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE usuarios
    SET rating_avg = (
        SELECT COALESCE(ROUND(AVG(estrellas)::NUMERIC, 1), 0.0)
        FROM calificaciones
        WHERE vendedor_id = COALESCE(NEW.vendedor_id, OLD.vendedor_id)
    )
    WHERE id = COALESCE(NEW.vendedor_id, OLD.vendedor_id);
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- (El trigger se declara aquí; depende de la tabla calificaciones creada abajo)
-- Se ejecuta después de crear calificaciones. Ver sección 10.


-- =============================================================================
-- 3. EMAIL_VERIFICADOS (RF-001 / RF-002)
-- =============================================================================
CREATE TABLE email_verificados (
    id                  SERIAL PRIMARY KEY,
    usuario_id          INT     NOT NULL UNIQUE,
    token_verificacion  VARCHAR(255) NOT NULL,
    verificado          BOOLEAN DEFAULT false,
    fecha_emision       TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_expiracion    TIMESTAMP NOT NULL,               -- Máx 24 horas (RF-002)
    CONSTRAINT fk_verificacion_usuario FOREIGN KEY (usuario_id)
        REFERENCES usuarios(id) ON DELETE CASCADE
);


-- =============================================================================
-- 4. PUBLICACIONES (tabla base para servicios y productos)
-- =============================================================================
CREATE TABLE publicaciones (
    id                SERIAL PRIMARY KEY,
    usuario_id        INT    NOT NULL,
    tipo              VARCHAR(20) NOT NULL
                      CHECK (tipo IN ('freelance', 'marketplace')),
    fecha_publicacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    estado            VARCHAR(20) DEFAULT 'activa'
                      CHECK (estado IN ('activa', 'inactiva')),   -- RF-010 / RF-014
    CONSTRAINT fk_publicacion_usuario FOREIGN KEY (usuario_id)
        REFERENCES usuarios(id) ON DELETE CASCADE
);


-- =============================================================================
-- 5. SERVICIOS_FREELANCE (RF-006)
-- [CAMBIO 3] +url_portada:          imagen de portada de la tarjeta (Services.jsx)
-- [CAMBIO 3]  disponibilidad_horaria → TEXT (era VARCHAR(255), demasiado corto)
-- =============================================================================
CREATE TABLE servicios_freelance (
    publicacion_id          INT  PRIMARY KEY,           -- Relación 1:1 con publicaciones
    titulo                  VARCHAR(150) NOT NULL,
    materia                 VARCHAR(50)  NOT NULL,       -- Filtro en Services.jsx: Matemáticas, Física, etc.
    precio_hora             INT          NOT NULL CHECK (precio_hora >= 0),
    disponibilidad_horaria  TEXT         NOT NULL,       -- [CAMBIO] TEXT para horarios detallados
    descripcion             TEXT         NOT NULL,
    url_portada             TEXT,                        -- [NUEVO] imagen de la card en Services.jsx
    CONSTRAINT fk_freelance_base FOREIGN KEY (publicacion_id)
        REFERENCES publicaciones(id) ON DELETE CASCADE
);


-- =============================================================================
-- 6. PRODUCTOS_MARKETPLACE (RF-007)
-- [CAMBIO 4] +materia: filtro lateral en Marketplace.jsx (Matemáticas, Física, etc.)
--            NULL permitido porque no todos los productos tienen materia asociada
--            (ej: Airpods, ropa). Se filtra solo si IS NOT NULL.
-- =============================================================================
CREATE TABLE productos_marketplace (
    publicacion_id  INT  PRIMARY KEY,                   -- Relación 1:1 con publicaciones
    titulo          VARCHAR(150) NOT NULL,
    precio          INT          NOT NULL CHECK (precio >= 0),
    estado_articulo VARCHAR(20)  NOT NULL
                    CHECK (estado_articulo IN ('nuevo', 'usado', 'poco uso')),  -- RF-023
    categoria       VARCHAR(50)  NOT NULL,              -- Libros, Calculadoras, Electrónica, etc. (RF-024)
    materia         VARCHAR(50),                        -- [NUEVO] NULL si no aplica (ej: ropa, electrónica)
    descripcion     TEXT         NOT NULL,
    CONSTRAINT fk_marketplace_base FOREIGN KEY (publicacion_id)
        REFERENCES publicaciones(id) ON DELETE CASCADE
);


-- =============================================================================
-- 7. IMAGENES_PUBLICACION
-- Nota: el límite de 6 fotos por publicación (RF-006/007) se debe validar en
-- la capa de aplicación (backend), ya que PostgreSQL no soporta CHECK con
-- subqueries correlacionadas en INSERT directo.
-- La imagen principal (es_principal = true) es la que aparece en los carruseles
-- de detalle (ProductDetails.jsx / ServiceDetails.jsx).
-- url_portada en servicios_freelance es la imagen del CARD en el listado,
-- que puede ser distinta a la primera del carrusel.
-- =============================================================================
CREATE TABLE imagenes_publicacion (
    id             SERIAL PRIMARY KEY,
    publicacion_id INT  NOT NULL,
    url_imagen     TEXT NOT NULL,
    es_principal   BOOLEAN DEFAULT false,
    CONSTRAINT fk_imagen_publicacion FOREIGN KEY (publicacion_id)
        REFERENCES publicaciones(id) ON DELETE CASCADE
);


-- =============================================================================
-- 8. CONVERSACIONES (RF-028)
-- =============================================================================
CREATE TABLE conversaciones (
    id             SERIAL PRIMARY KEY,
    publicacion_id INT,                                 -- Vincula el chat a la publicación
    comprador_id   INT NOT NULL,
    vendedor_id    INT NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_conversacion_pub  FOREIGN KEY (publicacion_id)
        REFERENCES publicaciones(id) ON DELETE SET NULL,
    CONSTRAINT fk_conversacion_comp FOREIGN KEY (comprador_id)
        REFERENCES usuarios(id) ON DELETE CASCADE,
    CONSTRAINT fk_conversacion_vend FOREIGN KEY (vendedor_id)
        REFERENCES usuarios(id) ON DELETE CASCADE
);


-- =============================================================================
-- 9. MENSAJES (RF-029)
-- =============================================================================
CREATE TABLE mensajes (
    id               SERIAL PRIMARY KEY,
    conversacion_id  INT  NOT NULL,
    emisor_id        INT  NOT NULL,
    contenido        TEXT NOT NULL,
    leido            BOOLEAN DEFAULT false,
    fecha_envio      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_mensaje_conv FOREIGN KEY (conversacion_id)
        REFERENCES conversaciones(id) ON DELETE CASCADE,
    CONSTRAINT fk_mensaje_emi  FOREIGN KEY (emisor_id)
        REFERENCES usuarios(id) ON DELETE CASCADE
);


-- =============================================================================
-- 10. CALIFICACIONES (RF-030 / RF-031)
-- =============================================================================
CREATE TABLE calificaciones (
    id               SERIAL PRIMARY KEY,
    evaluador_id     INT NOT NULL,
    vendedor_id      INT NOT NULL,
    publicacion_id   INT,
    estrellas        INT NOT NULL CHECK (estrellas BETWEEN 1 AND 5),
    comentario       VARCHAR(500),                      -- Máx 500 caracteres (RF-031)
    fecha_evaluacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_calif_evaluador FOREIGN KEY (evaluador_id)
        REFERENCES usuarios(id) ON DELETE CASCADE,
    CONSTRAINT fk_calif_vendedor  FOREIGN KEY (vendedor_id)
        REFERENCES usuarios(id) ON DELETE CASCADE,
    CONSTRAINT fk_calif_pub       FOREIGN KEY (publicacion_id)
        REFERENCES publicaciones(id) ON DELETE SET NULL
);

-- Trigger que mantiene rating_avg sincronizado en usuarios (declarado en sección 2)
CREATE TRIGGER trg_actualizar_rating_avg
AFTER INSERT OR UPDATE OR DELETE ON calificaciones
FOR EACH ROW EXECUTE FUNCTION fn_actualizar_rating_avg();


-- =============================================================================
-- 11. PUBLICACIONES_GUARDADAS (Módulo Favoritos)
-- =============================================================================
CREATE TABLE publicaciones_guardadas (
    usuario_id     INT NOT NULL,
    publicacion_id INT NOT NULL,
    fecha_guardado TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (usuario_id, publicacion_id),
    CONSTRAINT fk_guardada_usuario FOREIGN KEY (usuario_id)
        REFERENCES usuarios(id) ON DELETE CASCADE,
    CONSTRAINT fk_guardada_pub     FOREIGN KEY (publicacion_id)
        REFERENCES publicaciones(id) ON DELETE CASCADE
);


-- =============================================================================
-- 12. NOTIFICACIONES [TABLA NUEVA]
-- El ícono de campana en el navbar (Services.jsx, Marketplace.jsx, Profile.jsx)
-- muestra un badge con el conteo de notificaciones no leídas.
-- Tipos posibles: 'mensaje_nuevo', 'calificacion_recibida', 'publicacion_guardada',
--                 'sistema', etc. (extensible según RF futuros)
-- =============================================================================
CREATE TABLE notificaciones (
    id          SERIAL PRIMARY KEY,
    usuario_id  INT         NOT NULL,                   -- destinatario
    tipo        VARCHAR(50) NOT NULL,                   -- 'mensaje_nuevo', 'calificacion_recibida', ...
    referencia_id   INT,                                -- id de la entidad relacionada (mensaje, calificación, etc.)
    leida       BOOLEAN     DEFAULT false,
    fecha       TIMESTAMP   DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_notif_usuario FOREIGN KEY (usuario_id)
        REFERENCES usuarios(id) ON DELETE CASCADE
);


-- =============================================================================
-- 13. LOG_AUDITORIA (Seguridad y Moderación)
-- =============================================================================
CREATE TABLE log_auditoria (
    id           SERIAL PRIMARY KEY,
    usuario_id   INT,                                   -- Admin que realizó la acción
    accion       VARCHAR(100) NOT NULL,                 -- 'ELIMINAR_PUBLICACION', 'ACTIVAR_CUENTA', ...
    detalles     TEXT,
    fecha_evento TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_log_usuario FOREIGN KEY (usuario_id)
        REFERENCES usuarios(id) ON DELETE SET NULL
);


-- =============================================================================
-- VISTA AUXILIAR: v_servicios_listado
-- Resuelve la query más común del frontend (Services.jsx): card con datos del
-- usuario + servicio + imagen de portada + rating.
-- =============================================================================
CREATE OR REPLACE VIEW v_servicios_listado AS
SELECT
    p.id                        AS publicacion_id,
    p.fecha_publicacion,
    p.estado,
    u.id                        AS usuario_id,
    u.nombre                    AS usuario_nombre,
    u.carrera                   AS usuario_carrera,
    u.foto_perfil               AS usuario_foto_perfil,
    u.rating_avg,
    sf.titulo,
    sf.materia,
    sf.precio_hora,
    sf.descripcion,
    sf.url_portada,
    sf.disponibilidad_horaria
FROM publicaciones p
JOIN usuarios u ON p.usuario_id = u.id
JOIN servicios_freelance sf ON sf.publicacion_id = p.id
WHERE p.estado = 'activa';


-- =============================================================================
-- VISTA AUXILIAR: v_productos_listado
-- Resuelve la query de Marketplace.jsx: grilla con precio, título, estado,
-- imagen principal y datos del vendedor.
-- =============================================================================
CREATE OR REPLACE VIEW v_productos_listado AS
SELECT
    p.id                        AS publicacion_id,
    p.fecha_publicacion,
    p.estado,
    u.id                        AS usuario_id,
    u.nombre                    AS usuario_nombre,
    pm.titulo,
    pm.precio,
    pm.estado_articulo,
    pm.categoria,
    pm.materia,
    pm.descripcion,
    img.url_imagen              AS imagen_principal
FROM publicaciones p
JOIN usuarios u ON p.usuario_id = u.id
JOIN productos_marketplace pm ON pm.publicacion_id = p.id
LEFT JOIN imagenes_publicacion img
       ON img.publicacion_id = p.id AND img.es_principal = true
WHERE p.estado = 'activa';
