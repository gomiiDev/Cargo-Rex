create table docente (
    id               bigint generated always as identity primary key,
    identificacion   varchar(20)  not null constraint docente_identificacion_unica unique,
    nombres          varchar(100) not null,
    apellidos        varchar(100) not null,
    relacion_laboral varchar(20)  not null check (relacion_laboral in ('TITULAR', 'NO_TITULAR')),
    dedicacion       varchar(20)  not null check (dedicacion in ('TIEMPO_COMPLETO', 'MEDIO_TIEMPO', 'POR_HORAS'))
);
