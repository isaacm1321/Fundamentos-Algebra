contenidoEntrada = `
<section>
    <h1>Matrices IV: Métodos Avanzados y Ecuaciones</h1>

    <p>
        En esta última parte juntamos varias herramientas más avanzadas para resolver sistemas y ecuaciones: la matriz inversa para cualquier tamaño <strong>n × n</strong>, la regla de Cramer usando determinantes, el repaso de ecuaciones cuadráticas y las ecuaciones matriciales.
    </p>

    <hr>

    <h2>1. Matriz Inversa de Orden n × n</h2>
    <p>
        Cuando la matriz es de 3 × 3 o mayor, ya no basta la fórmula corta de 2 × 2. Aquí recurrimos al determinante y a la <strong>matriz adjunta</strong>:
    </p>

    <p><strong>A<sup>-1</sup> = (1 / det(A)) × adj(A)</strong></p>

    <ul>
        <li><strong>det(A):</strong> Es el determinante de la matriz original (recuerda que debe ser distinto de cero para que exista inversa).</li>
        <li><strong>adj(A):</strong> Se construye sacando la matriz de cofactores de A y luego sacándole su transpuesta.</li>
    </ul>

    <p><strong>Ejemplo:</strong> A = [[1, 2, 0], [0, 1, 0], [0, 0, 1]]</p>

    <h4>Procedimiento paso a paso:</h4>
    <ul>
        <li>Calculamos su determinante: det(A) = 1.</li>
        <li>Obtenemos su matriz adjunta (transpuesta de los cofactores): adj(A) = [[1, -2, 0], [0, 1, 0], [0, 0, 1]].</li>
        <li>Dividimos entre det(A) = 1.</li>
        <li><strong>Resultado:</strong> A<sup>-1</sup> = <strong>[[1, -2, 0], [0, 1, 0], [0, 0, 1]]</strong></li>
    </ul>

    <hr>

    <h2>2. Regla de Cramer</h2>
    <p>
        La regla de Cramer nos permite resolver sistemas cuadrados (mismo número de ecuaciones que de incógnitas) utilizando únicamente determinantes, siempre y cuando el determinante principal <strong>D</strong> sea diferente de cero.
    </p>

    <p>Para un sistema de 2 × 2 (a₁x + b₁y = c₁, &nbsp; a₂x + b₂y = c₂):</p>
    <ul>
        <li>Calculamos el determinante principal <strong>D</strong> con los coeficientes de x e y.</li>
        <li>Calculamos <strong>Dx</strong> cambiando la columna de x por los términos independientes.</li>
        <li>Calculamos <strong>Dy</strong> cambiando la columna de y por los términos independientes.</li>
        <li>Finalmente dividimos: <strong>x = Dx / D</strong> y <strong>y = Dy / D</strong>.</li>
    </ul>

    <p><strong>Ejemplo:</strong></p>
    <p>x + y = 5</p>
    <p>2x + y = 8</p>

    <h4>Procedimiento paso a paso:</h4>
    <ul>
        <li>Determinante principal: D = (1 × 1) - (1 × 2) = -1</li>
        <li>Determinante para x: Dx = (5 × 1) - (1 × 8) = -3</li>
        <li>Determinante para y: Dy = (1 × 8) - (5 × 2) = -2</li>
        <li>Dividimos cada uno entre D: x = -3 / -1 = <strong>3</strong>, &nbsp; y = -2 / -1 = <strong>2</strong></li>
        <li><strong>Solución:</strong> x = 3, y = 2.</li>
    </ul>

    <p>Para sistemas de más incógnitas la idea es exactamente la misma: sustituir la columna de la variable que buscas por la columna de resultados y dividir entre D.</p>

    <hr>

    <h2>3. Ecuaciones Cuadráticas</h2>
    <p>
        Una ecuación cuadrática es una ecuación de segundo grado donde el mayor exponente de la incógnita es 2. Su forma general es:
    </p>

    <p><strong>ax² + bx + c = 0</strong> (con a ≠ 0)</p>

    <p>
        Aunque se pueden resolver factorizando o completando el cuadrado, la herramienta que nunca falla es la <strong>fórmula general</strong>:
    </p>

    <p><strong>x = (-b ± √(b² - 4ac)) / 2a</strong></p>

    <p>A lo que queda dentro de la raíz se le llama <strong>discriminante (Δ = b² - 4ac)</strong>, y nos dice cuántas soluciones reales hay:</p>
    <ul>
        <li><strong>Δ &gt; 0:</strong> Hay dos soluciones reales diferentes.</li>
        <li><strong>Δ = 0:</strong> Hay una única solución real (doble).</li>
        <li><strong>Δ &lt; 0:</strong> No hay soluciones reales; las dos son complejas conjugadas.</li>
    </ul>

    <p><strong>Ejemplo:</strong> x² - 5x + 6 = 0</p>

    <h4>Procedimiento paso a paso:</h4>
    <ul>
        <li>Identificamos coeficientes: a = 1, b = -5, c = 6.</li>
        <li>Calculamos el discriminante: Δ = (-5)² - 4(1)(6) = 25 - 24 = 1.</li>
        <li>Sustituimos en la fórmula general: x = (5 ± √1) / 2.</li>
        <li>Sacamos ambas raíces: x₁ = (5 + 1) / 2 = <strong>3</strong> y x₂ = (5 - 1) / 2 = <strong>2</strong>.</li>
        <li><strong>Resultado:</strong> x = 3 y x = 2.</li>
    </ul>

    <hr>

    <h2>4. Ecuaciones Matriciales</h2>
    <p>
        Una ecuación matricial funciona parecido a una ecuación normal, solo que aquí la incógnita es una matriz completa (por ejemplo <strong>X</strong>).
        Si tenemos la forma <strong>AX = B</strong> y sabemos que A es cuadrada e invertible, despejamos X multiplicando por A<sup>-1</sup> por la izquierda:
    </p>

    <p><strong>X = A<sup>-1</sup>B</strong></p>

    <p><strong>Ejemplo:</strong> A = [[2, 0], [0, 3]] y B = [[4], [9]]</p>

    <h4>Procedimiento paso a paso:</h4>
    <ul>
        <li>Obtenemos la inversa de A: A<sup>-1</sup> = [[1/2, 0], [0, 1/3]].</li>
        <li>Multiplicamos A<sup>-1</sup> por B: X = [[1/2, 0], [0, 1/3]] × [[4], [9]].</li>
        <li>Obtenemos X = [[2], [3]].</li>
        <li><strong>Solución:</strong> x = 2, y = 3.</li>
    </ul>

    <hr>

    <h2>Conclusión</h2>
    <p>
        Con estos métodos cerramos el recorrido por matrices y ecuaciones: desde las operaciones básicas hasta determinantes, sistemas lineales con Gauss, Gauss-Jordan, Cramer e inversas, que son la base para resolver problemas reales en ingeniería, física y computación.
    </p>
</section>
`;
