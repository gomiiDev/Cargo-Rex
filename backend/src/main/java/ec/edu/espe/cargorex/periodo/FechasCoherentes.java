package ec.edu.espe.cargorex.periodo;

import jakarta.validation.Constraint;
import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;
import jakarta.validation.Payload;
import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

/** La fecha de fin es posterior a la de inicio. El error se asigna al campo {@code fechaFin}. */
@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
@Constraint(validatedBy = FechasCoherentes.Validador.class)
@interface FechasCoherentes {

    String message() default "debe ser posterior a la fecha de inicio";

    Class<?>[] groups() default {};

    Class<? extends Payload>[] payload() default {};

    class Validador implements ConstraintValidator<FechasCoherentes, DatosPeriodo> {

        @Override
        public boolean isValid(DatosPeriodo datos, ConstraintValidatorContext contexto) {
            if (datos.fechaInicio() == null || datos.fechaFin() == null
                    || datos.fechaFin().isAfter(datos.fechaInicio())) {
                return true;
            }
            contexto.disableDefaultConstraintViolation();
            contexto.buildConstraintViolationWithTemplate(contexto.getDefaultConstraintMessageTemplate())
                    .addPropertyNode("fechaFin").addConstraintViolation();
            return false;
        }
    }
}
