create table carga_horaria (
    id                    bigint generated always as identity primary key,
    docente_id            bigint       not null references docente,
    periodo_id            bigint       not null references periodo_academico,
    -- Horas recibidas de cada actividad
    clase                 integer      not null check (clase >= 0),
    otras_docencia        integer      not null check (otras_docencia >= 0),
    investigacion         integer      not null check (investigacion >= 0),
    vinculacion           integer      not null check (vinculacion >= 0),
    gestion               integer      not null check (gestion >= 0),
    -- Copia de los umbrales con los que se validó
    norma                 varchar(100) not null,
    horas_semanales       integer      not null,
    clase_minimo          integer      not null,
    clase_minimo_reducido integer      not null,
    clase_maximo          integer      not null,
    generada_en           timestamptz  not null,
    constraint carga_unica_por_docente_y_periodo unique (docente_id, periodo_id)
);

create index carga_horaria_por_periodo on carga_horaria (periodo_id);

create table carga_incumplimiento (
    carga_id bigint       not null references carga_horaria on delete cascade,
    orden    integer      not null,
    regla    varchar(10)  not null check (regla in ('RN_03', 'RN_06', 'RN_07')),
    mensaje  varchar(200) not null,
    primary key (carga_id, orden)
);
