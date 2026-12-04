package ec.edu.espe.cargorex.compartido;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.info.Info;
import org.springframework.context.annotation.Configuration;

@Configuration(proxyBeanMethods = false)
@OpenAPIDefinition(info = @Info(title = "API de Cargo-Rex", version = "1",
        description = "Carga horaria semanal de los docentes titulares a tiempo completo. Las reglas se citan con "
                + "los identificadores de docs/reglas-negocio.md."))
class ConfiguracionOpenApi {
}
