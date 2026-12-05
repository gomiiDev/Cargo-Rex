package ec.edu.espe.cargorex.compartido;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.info.Info;
import io.swagger.v3.oas.models.media.Schema;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import org.springdoc.core.customizers.OpenApiCustomizer;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration(proxyBeanMethods = false)
@OpenAPIDefinition(info = @Info(title = "API de Cargo-Rex", version = "1",
        description = "Carga horaria semanal de los docentes titulares a tiempo completo. Las reglas se citan con "
                + "los identificadores de docs/reglas-negocio.md."))
class ConfiguracionOpenApi {

    /**
     * Marca como obligatorios todos los campos de las respuestas correctas, también los anidados: siempre llegan y
     * ninguno puede ser nulo. Así no hay que anotar las clases del dominio. Las peticiones no cambian.
     */
    @Bean
    OpenApiCustomizer camposObligatoriosEnRespuestas() {
        return openApi -> {
            @SuppressWarnings("rawtypes")
            Map<String, Schema> esquemas = openApi.getComponents().getSchemas();
            Set<String> visitados = new HashSet<>();
            openApi.getPaths().values().stream()
                    .flatMap(ruta -> ruta.readOperations().stream())
                    .flatMap(operacion -> operacion.getResponses().entrySet().stream())
                    .filter(respuesta -> respuesta.getKey().startsWith("2"))
                    .map(respuesta -> respuesta.getValue().getContent())
                    .filter(Objects::nonNull)
                    .flatMap(contenido -> contenido.values().stream())
                    .forEach(medio -> marcarObligatorios(medio.getSchema(), esquemas, visitados));
        };
    }

    @SuppressWarnings("rawtypes")
    private static void marcarObligatorios(Schema<?> esquema, Map<String, Schema> esquemas, Set<String> visitados) {
        if (esquema == null) {
            return;
        }
        if (esquema.get$ref() != null) {
            String nombre = esquema.get$ref().substring(esquema.get$ref().lastIndexOf('/') + 1);
            if (visitados.add(nombre)) {
                marcarObligatorios(esquemas.get(nombre), esquemas, visitados);
            }
            return;
        }
        marcarObligatorios(esquema.getItems(), esquemas, visitados);
        if (esquema.getProperties() != null) {
            esquema.setRequired(new ArrayList<>(esquema.getProperties().keySet()));
            esquema.getProperties().values().forEach(propiedad -> marcarObligatorios(propiedad, esquemas, visitados));
        }
    }
}
