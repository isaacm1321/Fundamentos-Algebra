contenidoEntrada = `
<section>
    <h1>Matrices III: Sistemas de Ecuaciones Lineales</h1>

    <p>
        Un sistema de ecuaciones lineales es básicamente un grupo de dos o más ecuaciones que comparten las mismas incógnitas.
        Nuestro objetivo al resolverlo es encontrar los valores numéricos de esas variables que hacen que todas las ecuaciones se cumplan al mismo tiempo.
    </p>

    <p><strong>Ejemplo rápido:</strong></p>
    <p>x + y = 5</p>
    <p>2x + y = 8</p>
    <p>Aquí la solución es <strong>x = 3</strong> y <strong>y = 2</strong>, porque al sustituirlos en ambas ecuaciones las igualdades cuadran perfecto.</p>

    <hr>

    <h2>1. Representación Matricial (AX = B)</h2>
    <p>
        Para no estar arrastrando las letras en cada paso, podemos pasar cualquier sistema de ecuaciones a forma de matrices con la expresión <strong>AX = B</strong>, donde:
    </p>

    <ul>
        <li><strong>A:</strong> Es la matriz que guarda los coeficientes de las incógnitas.</li>
        <li><strong>X:</strong> Es la matriz columna con las incógnitas.</li>
        <li><strong>B:</strong> Es la matriz columna con los resultados o términos independientes.</li>
    </ul>

    <p>Para el sistema anterior (x + y = 5, 2x + y = 8), nos queda así:</p>
    <p>A = [[1, 1], [2, 1]], &nbsp; X = [[x], [y]], &nbsp; B = [[5], [8]]</p>

    <hr>

    <h2>2. Matriz Aumentada y Operaciones Elementales</h2>
    <p>
        Todavía más práctico es juntar la matriz de coeficientes <strong>A</strong> y la columna de resultados <strong>B</strong> en una sola tabla llamada <strong>matriz aumentada</strong>, separándolas con una línea vertical:
    </p>

    <p>[1  1 | 5]</p>
    <p>[2  1 | 8]</p>

    <p>
        Sobre esta matriz podemos aplicar tres <strong>operaciones elementales por filas</strong> sin alterar la solución del sistema:
    </p>

    <ul>
        <li><strong>Intercambiar filas:</strong> Cambiar de lugar dos filas cualesquiera.</li>
        <li><strong>Multiplicar una fila:</strong> Multiplicar toda una fila por un número distinto de cero.</li>
        <li><strong>Sumar múltiplos de filas:</strong> Sumarle a una fila el resultado de multiplicar otra fila por algún número.</li>
    </ul>

    <hr>

    <h2>3. Método de Eliminación de Gauss</h2>
    <p>
        El método de Gauss consiste en usar las operaciones por filas para dejar ceros debajo de la diagonal principal (lo que se conoce como <em>forma escalonada</em>).
        Una vez ahí, vamos despejando las variables de abajo hacia arriba (sustitución hacia atrás).
    </p>

    <p><strong>Sistema a resolver:</strong></p>
    <p>x + y = 5</p>
    <p>2x + y = 8</p>

    <h4>Procedimiento paso a paso:</h4>
    <ul>
        <li>Partimos de la matriz aumentada:<br>[1  1 | 5]<br>[2  1 | 8]</li>
        <li>Eliminamos el 2 de la segunda fila haciendo <strong>F2 = F2 - 2F1</strong>:<br>[1  1 | 5]<br>[0 -1 | -2]</li>
        <li>De la segunda fila leemos directamente que -y = -2, por lo que <strong>y = 2</strong>.</li>
        <li>Sustituimos y = 2 en la primera ecuación: x + 2 = 5, así que <strong>x = 3</strong>.</li>
    </ul>

    <h4>Comprobación:</h4>
    <p>3 + 2 = 5 y 2(3) + 2 = 8. Ambos lados cumplen, así que la solución <strong>x = 3, y = 2</strong> es correcta.</p>

    <hr>

    <h2>4. Método de Gauss-Jordan</h2>
    <p>
        Gauss-Jordan lleva el proceso un paso más allá: en lugar de detenerse en la forma escalonada, busca dejar <strong>unos en la diagonal</strong> y <strong>ceros tanto abajo como arriba</strong> de cada uno (forma escalonada reducida).
        La ventaja es que al final no hay que despejar nada: las respuestas se leen directo.
    </p>

    <p><strong>Usando el mismo sistema:</strong> x + y = 5, &nbsp; 2x + y = 8</p>

    <h4>Procedimiento paso a paso:</h4>
    <ul>
        <li>Aplicamos el mismo primer paso (<strong>F2 = F2 - 2F1</strong>):<br>[1  1 | 5]<br>[0 -1 | -2]</li>
        <li>Convertimos el -1 en 1 multiplicando la fila 2 por -1:<br>[1 1 | 5]<br>[0 1 | 2]</li>
        <li>Eliminamos el 1 que está arriba en la fila 1 haciendo <strong>F1 = F1 - F2</strong>:<br>[1 0 | 3]<br>[0 1 | 2]</li>
        <li><strong>Resultado directo:</strong> <strong>x = 3</strong> y <strong>y = 2</strong>.</li>
    </ul>

    <hr>

    <h2>5. ¿Cuál conviene usar? (Gauss vs. Gauss-Jordan)</h2>
    <ul>
        <li><strong>Gauss:</strong> Requiere menos operaciones sobre la matriz porque solo limpia hacia abajo, y al final se resuelve con sustitución hacia atrás.</li>
        <li><strong>Gauss-Jordan:</strong> Hace un par de pasos extra para limpiar también hacia arriba, pero te entrega el valor de cada incógnita listo en la última columna.</li>
    </ul>

    <hr>

    <h2>Conclusión</h2>
    <p>
        Pasar un sistema de ecuaciones a una matriz aumentada y aplicar Gauss o Gauss-Jordan evita enredos con las variables y nos da un camino mecánico y seguro para resolver sistemas de cualquier tamaño.
    </p>
</section>
`;
