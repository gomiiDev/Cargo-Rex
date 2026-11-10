package ec.edu.espe.cargorex.cargahoraria;

import ec.edu.espe.cargorex.parametros.Umbrales;
import java.util.ArrayList;
import java.util.List;

/**
 * Comprueba la carga semanal de un docente titular a tiempo completo (RN-03, RN-06 y RN-07).
 *
 * <p>No depende de Spring ni de la base de datos, y no contiene ningún umbral: los recibe en cada llamada.
 */
public class ValidadorCargaHoraria {

    public ResultadoValidacion validar(HorasPorActividad horas, Umbrales umbrales) {
        List<Incumplimiento> incumplimientos = new ArrayList<>();
        comprobarTotal(horas, umbrales, incumplimientos);
        comprobarClase(horas, umbrales, incumplimientos);
        return new ResultadoValidacion(horas.total(), incumplimientos);
    }

    private void comprobarTotal(HorasPorActividad horas, Umbrales umbrales, List<Incumplimiento> incumplimientos) {
        int diferencia = horas.total() - umbrales.horasSemanales();
        if (diferencia < 0) {
            incumplimientos.add(new Incumplimiento(Regla.RN_03, "%s %s para llegar a %d".formatted(
                    diferencia == -1 ? "Falta" : "Faltan", enHoras(-diferencia), umbrales.horasSemanales())));
        } else if (diferencia > 0) {
            incumplimientos.add(new Incumplimiento(Regla.RN_03, "%s %s para ajustarse a %d".formatted(
                    diferencia == 1 ? "Sobra" : "Sobran", enHoras(diferencia), umbrales.horasSemanales())));
        }
    }

    private void comprobarClase(HorasPorActividad horas, Umbrales umbrales, List<Incumplimiento> incumplimientos) {
        boolean reducido = horas.tieneOtrasActividades();
        Regla regla = reducido ? Regla.RN_07 : Regla.RN_06;
        int minimo = reducido ? umbrales.claseMinimoReducido() : umbrales.claseMinimo();

        if (horas.clase() < minimo) {
            incumplimientos.add(new Incumplimiento(regla, "Tiene %s de clase y el mínimo es %d".formatted(
                    enHoras(horas.clase()), minimo)));
        } else if (horas.clase() > umbrales.claseMaximo()) {
            incumplimientos.add(new Incumplimiento(regla, "Tiene %s de clase y el máximo es %d".formatted(
                    enHoras(horas.clase()), umbrales.claseMaximo())));
        }
    }

    private static String enHoras(int cantidad) {
        return cantidad == 1 ? "1 hora" : cantidad + " horas";
    }
}
