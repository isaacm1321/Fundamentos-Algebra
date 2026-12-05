contenidoEntrada = `
<section>
    <h1>Matrices I: Conceptos y Operaciones Básicas</h1>

    <p>
        Cuando empezamos a trabajar con varios datos o sistemas de ecuaciones al mismo tiempo, acomodar los números en orden se vuelve clave.
        Ahí es donde entran las matrices: básicamente son arreglos rectangulares de números, símbolos o expresiones organizados en filas (horizontales) y columnas (verticales).
    </p>

    <p>
        Por costumbre, las nombramos con letras mayúsculas como <strong>A</strong>, <strong>B</strong> o <strong>C</strong>, y encerramos sus valores entre corchetes o paréntesis.
        Al tamaño de una matriz se le llama <strong>orden</strong> y se indica como <strong>m × n</strong>, donde <strong>m</strong> es la cantidad de filas y <strong>n</strong> la de columnas.
    </p>

    <p><strong>Ejemplo:</strong></p>
    <p>A = [[1, 2, 3], [4, 5, 6]]</p>
    <p>Como tiene 2 filas y 3 columnas, decimos que es una matriz de orden <strong>2 × 3</strong>.</p>

    <hr>

    <h2>1. Tipos de Matrices</h2>
    <p>
        Dependiendo de su forma o de los números que contienen, las matrices reciben nombres específicos que nos ayudan a identificarlas rápido:
    </p>

    <ul>
        <li><strong>Matriz fila:</strong> Cuenta únicamente con una fila.</li>
        <li><strong>Matriz columna:</strong> Cuenta únicamente con una columna.</li>
        <li><strong>Matriz rectangular:</strong> Su número de filas es distinto al de columnas.</li>
        <li><strong>Matriz cuadrada:</strong> Tiene exactamente la misma cantidad de filas y de columnas.</li>
        <li><strong>Matriz nula:</strong> Todos sus elementos valen cero.</li>
        <li><strong>Matriz diagonal:</strong> Es cuadrada y todos los números fuera de su diagonal principal son cero.</li>
        <li><strong>Matriz identidad:</strong> Es una matriz cuadrada con puros unos en la diagonal principal y ceros en todo lo demás.</li>
        <li><strong>Matriz triangular superior:</strong> Todos los elementos por debajo de la diagonal principal son cero.</li>
        <li><strong>Matriz triangular inferior:</strong> Todos los elementos por encima de la diagonal principal son cero.</li>
        <li><strong>Matriz simétrica:</strong> Al intercambiar sus filas por columnas queda exactamente igual que la original.</li>
    </ul>

    <p><strong>Ejemplo de matriz identidad (2 × 2):</strong></p>
    <p>I = [[1, 0], [0, 1]]</p>

    <hr>

    <h2>2. Suma de Matrices</h2>
    <p>
        Sumar matrices es bastante directo: solo tenemos que sumar cada elemento con el que ocupa exactamente la misma posición en la otra matriz.
        Eso sí, para poder sumarlas, ambas matrices deben tener exactamente el mismo orden.
    </p>

    <p><strong>Matrices a sumar:</strong></p>
    <p>A = [[1, 2], [3, 4]]</p>
    <p>B = [[5, 6], [7, 8]]</p>

    <h4>Procedimiento paso a paso:</h4>
    <ul>
        <li>Sumamos posición por posición: A + B = [[1 + 5, 2 + 6], [3 + 7, 4 + 8]]</li>
        <li><strong>Resultado:</strong> A + B = <strong>[[6, 8], [10, 12]]</strong></li>
    </ul>

    <hr>

    <h2>3. Resta de Matrices</h2>
    <p>
        Funciona igual que la suma, pero restando los elementos que están en la misma posición.
        Nuevamente, es indispensable que las dos matrices tengan las mismas dimensiones.
    </p>

    <p><strong>Matrices a restar:</strong></p>
    <p>A = [[8, 6], [5, 9]]</p>
    <p>B = [[3, 2], [1, 4]]</p>

    <h4>Procedimiento paso a paso:</h4>
    <ul>
        <li>Restamos elemento con elemento: A - B = [[8 - 3, 6 - 2], [5 - 1, 9 - 4]]</li>
        <li><strong>Resultado:</strong> A - B = <strong>[[5, 4], [4, 5]]</strong></li>
    </ul>

    <hr>

    <h2>4. Multiplicación por un Escalar</h2>
    <p>
        Cuando multiplicamos una matriz por un número real cualquiera (al que llamamos <strong>escalar</strong>), simplemente multiplicamos cada uno de los elementos de la matriz por ese número.
        El tamaño de la matriz no cambia.
    </p>

    <p><strong>Datos:</strong> A = [[1, 2], [3, 4]] y el escalar k = 3</p>

    <h4>Procedimiento paso a paso:</h4>
    <ul>
        <li>Multiplicamos cada entrada por 3: 3A = [[3(1), 3(2)], [3(3), 3(4)]]</li>
        <li><strong>Resultado:</strong> 3A = <strong>[[3, 6], [9, 12]]</strong></li>
    </ul>

    <hr>

    <h2>5. Multiplicación de Matrices</h2>
    <p>
        Aquí cambia un poco la dinámica: no se multiplica posición por posición, sino que tomamos cada <strong>fila</strong> de la primera matriz y la multiplicamos por cada <strong>columna</strong> de la segunda, sumando los productos obtenidos.
    </p>

    <p>
        Para que esta operación se pueda hacer, el número de columnas de la primera matriz debe coincidir con el número de filas de la segunda.
    </p>

    <p><strong>Matrices a multiplicar:</strong></p>
    <p>A = [[1, 2], [3, 4]]</p>
    <p>B = [[5, 6], [7, 8]]</p>

    <h4>Procedimiento paso a paso:</h4>
    <ul>
        <li>Para el primer elemento (fila 1 × columna 1): (1 × 5) + (2 × 7) = 5 + 14 = 19</li>
        <li>Para la fila 1 × columna 2: (1 × 6) + (2 × 8) = 6 + 16 = 22</li>
        <li>Para la fila 2 × columna 1: (3 × 5) + (4 × 7) = 15 + 28 = 43</li>
        <li>Para la fila 2 × columna 2: (3 × 6) + (4 × 8) = 18 + 32 = 50</li>
        <li><strong>Resultado:</strong> AB = <strong>[[19, 22], [43, 50]]</strong></li>
    </ul>

    <p>
        <strong>Ojo con esto:</strong> En matrices, el orden de los factores sí altera el producto; es decir, casi nunca se cumple que AB sea igual a BA.
    </p>

    <hr>

    <h2>6. Matriz Transpuesta</h2>
    <p>
        Sacar la transpuesta de una matriz (que escribimos como <strong>A<sup>T</sup></strong>) consiste simplemente en voltearla: lo que antes eran filas ahora pasan a ser columnas, y viceversa.
    </p>

    <p><strong>Ejemplo:</strong></p>
    <p>A = [[1, 2, 3], [4, 5, 6]]</p>

    <h4>Procedimiento:</h4>
    <ul>
        <li>Pasamos la primera fila a ser la primera columna, y la segunda fila a ser la segunda columna.</li>
        <li><strong>Resultado:</strong> A<sup>T</sup> = <strong>[[1, 4], [2, 5], [3, 6]]</strong></li>
    </ul>
    <p>Si la matriz original era de orden 2 × 3, su transpuesta queda de orden 3 × 2.</p>

    <hr>

    <h2>7. Matriz Inversa de 2 × 2</h2>
    <p>
        La matriz inversa de <strong>A</strong> (escrita como <strong>A<sup>-1</sup></strong>) es aquella que, al multiplicarse por la original, nos devuelve la matriz identidad.
        Para una matriz de 2 × 2 de la forma A = [[a, b], [c, d]], usamos la fórmula:
    </p>

    <p><strong>A<sup>-1</sup> = (1 / (ad - bc)) × [[d, -b], [-c, a]]</strong></p>

    <p>
        Esto solo se puede hacer si el determinante (ad - bc) es distinto de cero; si da cero, la matriz no tiene inversa.
    </p>

    <p><strong>Ejemplo:</strong> A = [[2, 1], [3, 2]]</p>

    <h4>Procedimiento paso a paso:</h4>
    <ul>
        <li>Calculamos primero el determinante: det(A) = (2 × 2) - (1 × 3) = 4 - 3 = 1</li>
        <li>Como es diferente de cero, aplicamos la fórmula intercambiando <em>a</em> y <em>d</em>, y cambiando el signo a <em>b</em> y <em>c</em>.</li>
        <li><strong>Resultado:</strong> A<sup>-1</sup> = <strong>[[2, -1], [-3, 2]]</strong></li>
    </ul>

    <hr>

    <h2>Conclusión</h2>
    <p>
        Dominar estas operaciones básicas nos da la base para todo lo que sigue en álgebra lineal, como calcular determinantes y resolver sistemas de ecuaciones completos de forma ordenada.
    </p>
</section>
`;
