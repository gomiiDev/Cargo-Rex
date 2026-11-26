package ec.edu.espe.cargorex;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;

@SpringBootApplication
@ConfigurationPropertiesScan
public class CargoRexBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(CargoRexBackendApplication.class, args);
	}

}
