import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.regex.Pattern;

public final class Theorems {
    private static final Pattern NUMBER = Pattern.compile("[+-]?(?:[0-9]+(?:\\.[0-9]*)?|\\.[0-9]+)(?:[eE][+-]?[0-9]+)?");

    private static double readNumber(String token) {
        if (!NUMBER.matcher(token).matches()) throw new NumberFormatException("INVALID_INPUT");
        return Double.parseDouble(token);
    }


    private static void require(boolean valid) {
        if (!valid) throw new IllegalArgumentException("INVALID_INPUT");
    }

    private static boolean angle(double x) {return x>0 && x<180;}

    public static double[] calculate(String mode, double[] v) {
        for (double x:v) require(Double.isFinite(x));
        switch (mode) {
            case "semicircle":
            case "tangentRadius":
                require(v.length==0); return new double[] {90};
            case "centre":
            case "inscribed":
            case "cyclic":
            case "tangentChord":
            case "sameSegment": {
                require(v.length==1);
                double x=v[0];
                if (mode.equals("inscribed")) {require(x>0 && x<360); return new double[] {x/2};}
                require(angle(x));
                return new double[] {mode.equals("centre") ? 2*x : mode.equals("cyclic") ? 180-x : x};
            }
            case "triangle":
                require(v.length==2 && angle(v[0]) && angle(v[1]));
                if (v[0]+v[1]>=180) throw new IllegalArgumentException("NO_TRIANGLE");
                return new double[] {180-v[0]-v[1]};
            case "check": {
                require(v.length==4);
                for (double x:v) require(angle(x));
                double a=v[0],b=v[1],c=v[2],d=v[3];
                boolean cyclic=Math.abs(a+c-180)<1e-9 && Math.abs(b+d-180)<1e-9;
                return new double[] {a+b+c+d,a+c,b+d,cyclic ? 1 : 0,180-a,180-b};
            }
            default: throw new IllegalArgumentException("UNKNOWN_MODE");
        }
    }

    private static void runLine(String line) {
        if (line.isBlank()) return;
        String[] parts = line.trim().split("\\s+");
        double[] values = new double[parts.length - 1];
        try {
            for (int i = 0; i < values.length; i++) values[i] = readNumber(parts[i + 1]);
            StringBuilder output = new StringBuilder("OK");
            for (double value : calculate(parts[0], values)) output.append(' ').append(value);
            System.out.println(output);
        } catch (NumberFormatException error) {
            System.out.println("ERROR INVALID_INPUT");
        } catch (IllegalArgumentException error) {
            System.out.println("ERROR " + error.getMessage());
        }
    }

    public static void main(String[] args) throws IOException {
        if (args.length > 0) {
            runLine(String.join(" ", args));
        } else {
            BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
            for (String line; (line = reader.readLine()) != null;) runLine(line);
        }
    }
}
