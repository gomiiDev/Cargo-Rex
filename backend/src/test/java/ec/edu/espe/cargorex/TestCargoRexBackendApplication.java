package ec.edu.espe.cargorex;

import org.springframework.boot.SpringApplication;

public class TestCargoRexBackendApplication {

	public static void main(String[] args) {
		SpringApplication.from(CargoRexBackendApplication::main).with(TestcontainersConfiguration.class).run(args);
	}

}
