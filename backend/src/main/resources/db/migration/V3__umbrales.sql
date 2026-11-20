-- btree_gist permite combinar igualdad de texto y solapamiento de fechas en una misma restricción.
create extension if not exists btree_gist;

create table umbral_regimen (
    id                    bigint generated always as identity primary key,
    relacion_laboral      varchar(20)  not null check (relacion_laboral in ('TITULAR', 'NO_TITULAR')),
    dedicacion            varchar(20)  not null check (dedicacion in ('TIEMPO_COMPLETO', 'MEDIO_TIEMPO', 'POR_HORAS')),
    vigente_desde         date         not null,
    vigente_hasta         date         not null,
    norma                 varchar(100) not null,
    horas_semanales       integer      not null,
    clase_minimo          integer      not null,
    clase_minimo_reducido integer      not null,
    clase_maximo          integer      not null,
    constraint umbral_vigencia_coherente check (vigente_hasta >= vigente_desde),
    constraint umbral_valores_coherentes check (
        0 <= clase_minimo_reducido
        and clase_minimo_reducido <= clase_minimo
        and clase_minimo <= clase_maximo
        and clase_maximo <= horas_semanales),
    constraint umbral_sin_solapamiento exclude using gist (
        relacion_laboral with =,
        dedicacion with =,
        daterange(vigente_desde, vigente_hasta, '[]') with &&)
);

-- RN-01, RN-06 y RN-07 para el titular a tiempo completo.
insert into umbral_regimen (relacion_laboral, dedicacion, vigente_desde, vigente_hasta, norma,
                            horas_semanales, clase_minimo, clase_minimo_reducido, clase_maximo)
values ('TITULAR', 'TIEMPO_COMPLETO', '2026-01-01', '2026-12-31', 'ESPE-CA-RES-2026-017', 40, 8, 3, 20);
