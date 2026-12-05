contenidoEntrada = `
<section>
    <h1>Matrices II: Determinantes y Cofactores</h1>

    <p>
        El determinante es un único número real que asociamos a cualquier matriz cuadrada, y se suele escribir como <strong>det(A)</strong> o <strong>|A|</strong>.
        Aunque parezca solo un número más, nos da información muy útil: por ejemplo, nos dice de inmediato si una matriz tiene inversa o no (si el determinante sale cero, no es invertible).
    </p>

    <hr>

    <h2>1. Determinante de una Matriz 2 × 2</h2>
    <p>
        En matrices de 2 × 2 el cálculo es muy rápido. Solo multiplicamos los elementos de la diagonal principal y le restamos el producto de la diagonal secundaria.
        Para una matriz A = [[a, b], [c, d]]:
    </p>

    <p><strong>det(A) = ad - bc</strong></p>

    <p><strong>Ejemplo:</strong> A = [[4, 2], [3, 5]]</p>

    <h4>Procedimiento paso a paso:</h4>
    <ul>
        <li>Multiplicamos la diagonal principal: 4 × 5 = 20</li>
        <li>Multiplicamos la diagonal secundaria: 2 × 3 = 6</li>
        <li>Restamos ambos resultados: det(A) = 20 - 6</li>
        <li><strong>Resultado: det(A) = 14</strong></li>
    </ul>

    <hr>

    <h2>2. Determinante 3 × 3: Regla de Sarrus</h2>
    <p>
        Cuando la matriz es de tercer orden (3 × 3), una forma muy práctica de sacar su determinante es la <strong>regla de Sarrus</strong>.
        Consiste en sumar los productos de las tres diagonales que bajan de izquierda a derecha, y restar los productos de las tres diagonales que suben.
    </p>

    <p>Para A = [[a, b, c], [d, e, f], [g, h, i]]:</p>
    <p><strong>det(A) = aei + bfg + cdh - ceg - bdi - afh</strong></p>

    <p><strong>Ejemplo:</strong> A = [[1, 2, 3], [0, 4, 5], [1, 0, 6]]</p>

    <h4>Procedimiento paso a paso:</h4>
    <ul>
        <li>Diagonales descendentes: (1 × 4 × 6) + (2 × 5 × 1) + (3 × 0 × 0) = 24 + 10 + 0 = 34</li>
        <li>Diagonales ascendentes: (3 × 4 × 1) + (2 × 0 × 6) + (1 × 5 × 0) = 12 + 0 + 0 = 12</li>
        <li>Restamos el segundo resultado del primero: det(A) = 34 - 12</li>
        <li><strong>Resultado: det(A) = 22</strong></li>
    </ul>

    <p>
        <strong>Nota:</strong> La regla de Sarrus funciona únicamente para matrices de 3 × 3; para matrices más grandes necesitamos cofactores.
    </p>

    <hr>

    <h2>3. Menores y Cofactores</h2>
    <p>
        Para trabajar con matrices de cualquier tamaño, primero necesitamos entender dos conceptos que van de la mano:
    </p>

    <ul>
        <li>
            <strong>Menor (M<sub>ij</sub>):</strong> Es el determinante de la submatriz que queda cuando tapamos (eliminamos) la fila <em>i</em> y la columna <em>j</em> del elemento seleccionado.
        </li>
        <li>
            <strong>Cofactor (C<sub>ij</sub>):</strong> Es ese mismo menor, pero multiplicado por un signo que depende de la posición del elemento, siguiendo la fórmula <strong>C<sub>ij</sub> = (-1)<sup>i+j</sup> × M<sub>ij</sub></strong>.
        </li>
    </ul>

    <p>En una matriz de 3 × 3, ese patrón de signos se ve así:</p>
    <p>[[+, -, +], [-, +, -], [+, -, +]]</p>

    <p><strong>Ejemplo:</strong> Tomando la matriz A = [[1, 2, 3], [0, 4, 5], [1, 0, 6]], calculemos C<sub>11</sub>:</p>

    <h4>Procedimiento paso a paso:</h4>
    <ul>
        <li>Eliminamos la fila 1 y la columna 1, quedándonos la submatriz [[4, 5], [0, 6]].</li>
        <li>Calculamos su determinante: M<sub>11</sub> = (4 × 6) - (5 × 0) = 24</li>
        <li>Aplicamos el signo de la posición (1, 1): C<sub>11</sub> = (-1)<sup>1+1</sup> × 24 = <strong>24</strong></li>
    </ul>

    <hr>

    <h2>4. Expansión por Cofactores (Orden n × n)</h2>
    <p>
        Con los cofactores listos, podemos calcular el determinante de cualquier matriz cuadrada sin importar qué tan grande sea.
        Solo elegimos una fila o columna (de preferencia la que tenga más ceros para hacer menos cuentas), multiplicamos cada elemento por su cofactor y sumamos todo:
    </p>

    <p><strong>det(A) = a<sub>11</sub>C<sub>11</sub> + a<sub>12</sub>C<sub>12</sub> + ... + a<sub>1n</sub>C<sub>1n</sub></strong></p>

    <p><strong>Ejemplo:</strong> Usando la misma matriz A = [[1, 2, 3], [0, 4, 5], [1, 0, 6]] y expandiendo por la primera fila:</p>

    <h4>Procedimiento paso a paso:</h4>
    <ul>
        <li>Ya teníamos C<sub>11</sub> = 24.</li>
        <li>Para C<sub>12</sub>: tapamos fila 1 y columna 2, nos queda [[0, 5], [1, 6]], así que M<sub>12</sub> = (0)(6) - (5)(1) = -5. Con el signo negativo de la posición (1, 2), C<sub>12</sub> = -(-5) = 5.</li>
        <li>Para C<sub>13</sub>: tapamos fila 1 y columna 3, nos queda [[0, 4], [1, 0]], así que M<sub>13</sub> = (0)(0) - (4)(1) = -4. Con el signo positivo de la posición (1, 3), C<sub>13</sub> = -4.</li>
        <li>Sumamos los productos: det(A) = 1(24) + 2(5) + 3(-4) = 24 + 10 - 12</li>
        <li><strong>Resultado: det(A) = 22</strong></li>
    </ul>

    <hr>

    <h2>Conclusión</h2>
    <p>
        Tanto la regla de Sarrus como la expansión por cofactores nos permiten obtener determinantes con seguridad.
        Este cálculo será indispensable más adelante para encontrar inversas de matrices grandes y resolver sistemas con la regla de Cramer.
    </p>
</section>
`;
