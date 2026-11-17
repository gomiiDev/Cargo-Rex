create table periodo_academico (
    id           bigint generated always as identity primary key,
    codigo       varchar(20)  not null constraint periodo_codigo_unico unique,
    nombre       varchar(100) not null,
    fecha_inicio date         not null,
    fecha_fin    date         not null,
    constraint periodo_fechas_coherentes check (fecha_fin > fecha_inicio)
);
