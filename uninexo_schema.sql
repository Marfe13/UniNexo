-- =============================================================================
-- 1. INSTITUCIONES (Entidad requerida en el informe)
-- =============================================================================
CREATE TABLE instituciones (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    dominio_autorizado VARCHAR(50) NOT NULL UNIQUE -- ej: 'pucv.cl' para escalabilidad (RNF-016)
);

-- =============================================================================
-- 2. USUARIOS (Entidad principal)
-- =============================================================================
CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    institucion_id INT, -- Vinculación institucional requerida
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL, -- Bcrypt (RNF-001)
    carrera VARCHAR(100) NOT NULL, -- Mostrado en Profile.jsx
    pais VARCHAR(50) DEFAULT 'Chile',
    fecha_nacimiento DATE,
    rating_avg NUMERIC(2,1) DEFAULT 0.0, -- Calculado automáticamente (RF-032)
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_usuario_institucion FOREIGN KEY (institucion_id) REFERENCES instituciones(id)
);

-- =============================================================================
-- 3. EMAIL_VERIFICADOS (Para control estricto de activación RF-001 / RF-002)
-- =============================================================================
CREATE TABLE email_verificados (
    id SERIAL PRIMARY KEY,
    usuario_id INT NOT NULL UNIQUE,
    token_verificacion VARCHAR(255) NOT NULL,
    verificado BOOLEAN DEFAULT false,
    fecha_emision TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_expiracion TIMESTAMP NOT NULL, -- Máximo 24 horas (RF-002)
    CONSTRAINT fk_verificacion_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

-- =============================================================================
-- 4. PUBLICACIONES (Tabla base del informe)
-- =============================================================================
CREATE TABLE publicaciones (
    id SERIAL PRIMARY KEY,
    usuario_id INT NOT NULL,
    tipo VARCHAR(20) NOT NULL CHECK (tipo IN ('freelance', 'marketplace')), -- Tipos declarados
    fecha_publicacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    estado VARCHAR(20) DEFAULT 'activa' CHECK (estado IN ('activa', 'inactiva')), -- RF-010 / RF-014
    CONSTRAINT fk_publicacion_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

-- =============================================================================
-- 5. SERVICIOS_FREELANCE (Especialización requerida por el informe y RF-006)
-- =============================================================================
CREATE TABLE servicios_freelance (
    publicacion_id INT PRIMARY KEY, -- Relación 1:1 con Publicaciones
    titulo VARCHAR(150) NOT NULL,
    materia VARCHAR(50) NOT NULL, -- Calculo, Programación, etc. (Filtro RF-017)
    precio_hora INT NOT NULL CHECK (precio_hora >= 0), -- RF-006
    disponibilidad_horaria VARCHAR(255) NOT NULL,
    descripcion TEXT NOT NULL,
    CONSTRAINT fk_freelance_base FOREIGN KEY (publicacion_id) REFERENCES publicaciones(id) ON DELETE CASCADE
);

-- =============================================================================
-- 6. PRODUCTOS_MARKETPLACE (Especialización requerida por el informe y RF-007)
-- =============================================================================
CREATE TABLE productos_marketplace (
    publicacion_id INT PRIMARY KEY, -- Relación 1:1 con Publicaciones
    titulo VARCHAR(150) NOT NULL,
    precio INT NOT NULL CHECK (precio >= 0),
    estado_articulo VARCHAR(20) NOT NULL CHECK (estado_articulo IN ('nuevo', 'usado', 'poco uso')), -- RF-023
    categoria VARCHAR(50) NOT NULL, -- Libros, Calculadoras, etc. (RF-024)
    descripcion TEXT NOT NULL,
    CONSTRAINT fk_marketplace_base FOREIGN KEY (publicacion_id) REFERENCES publicaciones(id) ON DELETE CASCADE
);

-- =============================================================================
-- 7. IMAGENES_PUBLICACION (Hasta 6 fotos por publicación según RF-006 y RF-007)
-- =============================================================================
CREATE TABLE imagenes_publicacion (
    id SERIAL PRIMARY KEY,
    publicacion_id INT NOT NULL,
    url_imagen TEXT NOT NULL, -- Enlace renderizado por Ricardo
    es_principal BOOLEAN DEFAULT false,
    CONSTRAINT fk_imagen_publicacion FOREIGN KEY (publicacion_id) REFERENCES publicaciones(id) ON DELETE CASCADE
);

-- =============================================================================
-- 8. CONVERSACIONES (Mensajería interna del informe)
-- =============================================================================
CREATE TABLE conversaciones (
    id SERIAL PRIMARY KEY,
    publicacion_id INT, -- Vincula el chat a la publicación (RF-028)
    comprador_id INT NOT NULL,
    vendedor_id INT NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_conversacion_pub FOREIGN KEY (publicacion_id) REFERENCES publicaciones(id) ON DELETE SET NULL,
    CONSTRAINT fk_conversacion_comp FOREIGN KEY (comprador_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    CONSTRAINT fk_conversacion_vend FOREIGN KEY (vendedor_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

-- =============================================================================
-- 9. MENSAJES (Hilos de conversación privados)
-- =============================================================================
CREATE TABLE mensajes (
    id SERIAL PRIMARY KEY,
    conversacion_id INT NOT NULL,
    emisor_id INT NOT NULL,
    contenido TEXT NOT NULL,
    leido BOOLEAN DEFAULT false, -- RF-029
    fecha_envio TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_mensaje_conv FOREIGN KEY (conversacion_id) REFERENCES conversaciones(id) ON DELETE CASCADE,
    CONSTRAINT fk_mensaje_emi FOREIGN KEY (emisor_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

-- =============================================================================
-- 10. CALIFICACIONES (Reputación P2P del informe)
-- =============================================================================
CREATE TABLE calificaciones (
    id SERIAL PRIMARY KEY,
    evaluador_id INT NOT NULL,
    vendedor_id INT NOT NULL,
    publicacion_id INT,
    estrellas INT NOT NULL CHECK (estrellas BETWEEN 1 AND 5), -- RF-030
    comentario VARCHAR(500), -- Límite de 500 caracteres (RF-031)
    fecha_evaluacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_calif_evaluador FOREIGN KEY (evaluador_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    CONSTRAINT fk_calif_vendedor FOREIGN KEY (vendedor_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    CONSTRAINT fk_calif_pub FOREIGN KEY (publicacion_id) REFERENCES publicaciones(id) ON DELETE SET NULL
);

-- =============================================================================
-- 11. PUBLICACIONES_GUARDADAS (Módulo Favoritos requerido por el informe)
-- =============================================================================
CREATE TABLE publicaciones_guardadas (
    usuario_id INT NOT NULL,
    publicacion_id INT NOT NULL,
    fecha_guardado TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (usuario_id, publicacion_id), -- Clave primaria compuesta
    CONSTRAINT fk_guardada_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    CONSTRAINT fk_guardada_pub FOREIGN KEY (publicacion_id) REFERENCES publicaciones(id) ON DELETE CASCADE
);

-- =============================================================================
-- 12. LOG_AUDITORIA (Seguridad y Moderación requerida por el informe)
-- =============================================================================
CREATE TABLE log_auditoria (
    id SERIAL PRIMARY KEY,
    usuario_id INT, -- Quién realizó la acción (ej: el Administrador moderando)
    accion VARCHAR(100) NOT NULL, -- ej: 'ELIMINAR_PUBLICACION', 'ACTIVAR_CUENTA'
    detalles TEXT,
    fecha_evento TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_log_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL
);