# Resuelve las ecuaciones por la regla de Cramer

### 53) Sistema de ecuaciones
$$\begin{cases} -3x - 3y + 3z = -12 \\ 5x + y - z = 8 \\ 2x = 2 \end{cases}$$

- **Procedimiento:**
  $$A = \begin{bmatrix} -3 & -3 & 3 \\ 5 & 1 & -1 \\ 2 & 0 & 0 \end{bmatrix}, \quad \mathbf{b} = \begin{bmatrix} -12 \\ 8 \\ 2 \end{bmatrix}$$
  $$\det(A) = (0 + (6) + (0)) - (6 + (0) + (0)) = 6 - 6 = 0$$
  $$\det(A_x) = \begin{vmatrix} -12 & -3 & 3 \\ 8 & 1 & -1 \\ 2 & 0 & 0 \end{vmatrix} = (0 + (6) + (0)) - (6 + (0) + (0)) = 6 - 6 = 0$$
  $$\det(A_y) = \begin{vmatrix} -3 & -12 & 3 \\ 5 & 8 & -1 \\ 2 & 2 & 0 \end{vmatrix} = (0 + (24) + (30)) - (48 + (6) + (0)) = 54 - 54 = 0$$
  $$\det(A_z) = \begin{vmatrix} -3 & -3 & -12 \\ 5 & 1 & 8 \\ 2 & 0 & 2 \end{vmatrix} = (-6 + (-48) + (0)) - (-24 + (0) + (-30)) = -54 - (-54) = 0$$
  Como $\det(A) = 0$ y además $\det(A_x) = \det(A_y) = \det(A_z) = 0$, el sistema es compatible indeterminado (de la tercera ecuación $x = 1$, y al sustituir en las dos primeras ambas se reducen a $y - z = 3$).
- **Resultado:**
  Infinitas soluciones (no tiene solución única, $\det(A) = 0$): $x = 1$, $y = t + 3$, $z = t$ para $t \in \mathbb{R}$.

---

### 54) Sistema de ecuaciones
$$\begin{cases} 5b - 5c = 10 \\ a - 2c = -13 \\ -4a + 2b - 6c = 8 \end{cases}$$

- **Procedimiento:**
  $$A = \begin{bmatrix} 0 & 5 & -5 \\ 1 & 0 & -2 \\ -4 & 2 & -6 \end{bmatrix}, \quad \mathbf{b} = \begin{bmatrix} 10 \\ -13 \\ 8 \end{bmatrix}$$
  $$\det(A) = (0 + (40) + (-10)) - (0 + (0) + (-30)) = 30 - (-30) = 60$$
  $$\det(A_a) = \begin{vmatrix} 10 & 5 & -5 \\ -13 & 0 & -2 \\ 8 & 2 & -6 \end{vmatrix} = (0 + (-80) + (130)) - (0 + (-40) + (390)) = 50 - 350 = -300$$
  $$\det(A_b) = \begin{vmatrix} 0 & 10 & -5 \\ 1 & -13 & -2 \\ -4 & 8 & -6 \end{vmatrix} = (0 + (80) + (-40)) - (-260 + (0) + (-60)) = 40 - (-320) = 360$$
  $$\det(A_c) = \begin{vmatrix} 0 & 5 & 10 \\ 1 & 0 & -13 \\ -4 & 2 & 8 \end{vmatrix} = (0 + (260) + (20)) - (0 + (0) + (40)) = 280 - 40 = 240$$
  $$a = \frac{\det(A_a)}{\det(A)} = \frac{-300}{60} = -5, \quad b = \frac{\det(A_b)}{\det(A)} = \frac{360}{60} = 6, \quad c = \frac{\det(A_c)}{\det(A)} = \frac{240}{60} = 4$$
- **Resultado:**
  $$(a, b, c) = (-5, 6, 4)$$

---

### 55) Sistema de ecuaciones
$$\begin{cases} x - z = 2 \\ -4x + 6y = -10 \\ -6x + 5y - z = -21 \end{cases}$$

- **Procedimiento:**
  $$A = \begin{bmatrix} 1 & 0 & -1 \\ -4 & 6 & 0 \\ -6 & 5 & -1 \end{bmatrix}, \quad \mathbf{b} = \begin{bmatrix} 2 \\ -10 \\ -21 \end{bmatrix}$$
  $$\det(A) = (-6 + (0) + (20)) - (36 + (0) + (0)) = 14 - 36 = -22$$
  $$\det(A_x) = \begin{vmatrix} 2 & 0 & -1 \\ -10 & 6 & 0 \\ -21 & 5 & -1 \end{vmatrix} = (-12 + (0) + (50)) - (126 + (0) + (0)) = 38 - 126 = -88$$
  $$\det(A_y) = \begin{vmatrix} 1 & 2 & -1 \\ -4 & -10 & 0 \\ -6 & -21 & -1 \end{vmatrix} = (10 + (0) + (-84)) - (-60 + (0) + (8)) = -74 - (-52) = -22$$
  $$\det(A_z) = \begin{vmatrix} 1 & 0 & 2 \\ -4 & 6 & -10 \\ -6 & 5 & -21 \end{vmatrix} = (-126 + (0) + (-40)) - (-72 + (-50) + (0)) = -166 - (-122) = -44$$
  $$x = \frac{\det(A_x)}{\det(A)} = \frac{-88}{-22} = 4, \quad y = \frac{\det(A_y)}{\det(A)} = \frac{-22}{-22} = 1, \quad z = \frac{\det(A_z)}{\det(A)} = \frac{-44}{-22} = 2$$
- **Resultado:**
  $$(x, y, z) = (4, 1, 2)$$

---

### 56) Sistema de ecuaciones
$$\begin{cases} 4x - 6y + z = -3 \\ 2x = -6 \\ 3x - 4y - 2z = 5 \end{cases}$$

- **Procedimiento:**
  $$A = \begin{bmatrix} 4 & -6 & 1 \\ 2 & 0 & 0 \\ 3 & -4 & -2 \end{bmatrix}, \quad \mathbf{b} = \begin{bmatrix} -3 \\ -6 \\ 5 \end{bmatrix}$$
  $$\det(A) = (0 + (0) + (-8)) - (0 + (0) + (24)) = -8 - 24 = -32$$
  $$\det(A_x) = \begin{vmatrix} -3 & -6 & 1 \\ -6 & 0 & 0 \\ 5 & -4 & -2 \end{vmatrix} = (0 + (0) + (24)) - (0 + (0) + (-72)) = 24 - (-72) = 96$$
  $$\det(A_y) = \begin{vmatrix} 4 & -3 & 1 \\ 2 & -6 & 0 \\ 3 & 5 & -2 \end{vmatrix} = (48 + (0) + (10)) - (-18 + (0) + (12)) = 58 - (-6) = 64$$
  $$\det(A_z) = \begin{vmatrix} 4 & -6 & -3 \\ 2 & 0 & -6 \\ 3 & -4 & 5 \end{vmatrix} = (0 + (108) + (24)) - (0 + (96) + (-60)) = 132 - 36 = 96$$
  $$x = \frac{\det(A_x)}{\det(A)} = \frac{96}{-32} = -3, \quad y = \frac{\det(A_y)}{\det(A)} = \frac{64}{-32} = -2, \quad z = \frac{\det(A_z)}{\det(A)} = \frac{96}{-32} = -3$$
- **Resultado:**
  $$(x, y, z) = (-3, -2, -3)$$

---

### 57) Sistema de ecuaciones
$$\begin{cases} -x + 2y - 5z = 26 \\ -x - 4y + z = -16 \\ -y + z = -7 \end{cases}$$

- **Procedimiento:**
  $$A = \begin{bmatrix} -1 & 2 & -5 \\ -1 & -4 & 1 \\ 0 & -1 & 1 \end{bmatrix}, \quad \mathbf{b} = \begin{bmatrix} 26 \\ -16 \\ -7 \end{bmatrix}$$
  $$\det(A) = (4 + (0) + (-5)) - (0 + (1) + (-2)) = -1 - (-1) = 0$$
  $$\det(A_x) = \begin{vmatrix} 26 & 2 & -5 \\ -16 & -4 & 1 \\ -7 & -1 & 1 \end{vmatrix} = (-104 + (-14) + (-80)) - (-140 + (-26) + (-32)) = -198 - (-198) = 0$$
  $$\det(A_y) = \begin{vmatrix} -1 & 26 & -5 \\ -1 & -16 & 1 \\ 0 & -7 & 1 \end{vmatrix} = (16 + (0) + (-35)) - (0 + (7) + (-26)) = -19 - (-19) = 0$$
  $$\det(A_z) = \begin{vmatrix} -1 & 2 & 26 \\ -1 & -4 & -16 \\ 0 & -1 & -7 \end{vmatrix} = (-28 + (0) + (26)) - (0 + (-16) + (14)) = -2 - (-2) = 0$$
  Como $\det(A) = 0$ y todos los determinantes auxiliares son $0$, el sistema es compatible indeterminado (al restar la segunda ecuación de la primera se obtiene $6y - 6z = 42 \implies -y + z = -7$, que coincide con la tercera ecuación).
- **Resultado:**
  Infinitas soluciones (no tiene solución única, $\det(A) = 0$): $x = 9 - 3t$, $y = t$, $z = t - 7$ para $t \in \mathbb{R}$.

---

### 58) Sistema de ecuaciones
$$\begin{cases} -3x - 5y - z = 11 \\ -4z = -12 \\ 5x - y + z = 17 \end{cases}$$

- **Procedimiento:**
  $$A = \begin{bmatrix} -3 & -5 & -1 \\ 0 & 0 & -4 \\ 5 & -1 & 1 \end{bmatrix}, \quad \mathbf{b} = \begin{bmatrix} 11 \\ -12 \\ 17 \end{bmatrix}$$
  $$\det(A) = (0 + (100) + (0)) - (0 + (-12) + (0)) = 100 - (-12) = 112$$
  $$\det(A_x) = \begin{vmatrix} 11 & -5 & -1 \\ -12 & 0 & -4 \\ 17 & -1 & 1 \end{vmatrix} = (0 + (340) + (-12)) - (0 + (44) + (60)) = 328 - 104 = 224$$
  $$\det(A_y) = \begin{vmatrix} -3 & 11 & -1 \\ 0 & -12 & -4 \\ 5 & 17 & 1 \end{vmatrix} = (36 + (-220) + (0)) - (60 + (204) + (0)) = -184 - 264 = -448$$
  $$\det(A_z) = \begin{vmatrix} -3 & -5 & 11 \\ 0 & 0 & -12 \\ 5 & -1 & 17 \end{vmatrix} = (0 + (300) + (0)) - (0 + (-36) + (0)) = 300 - (-36) = 336$$
  $$x = \frac{\det(A_x)}{\det(A)} = \frac{224}{112} = 2, \quad y = \frac{\det(A_y)}{\det(A)} = \frac{-448}{112} = -4, \quad z = \frac{\det(A_z)}{\det(A)} = \frac{336}{112} = 3$$
- **Resultado:**
  $$(x, y, z) = (2, -4, 3)$$

---

### 59) Sistema de ecuaciones
$$\begin{cases} -6r + s - 3t = -2 \\ 3r - t = -15 \\ 6r - 5s = -8 \end{cases}$$

- **Procedimiento:**
  $$A = \begin{bmatrix} -6 & 1 & -3 \\ 3 & 0 & -1 \\ 6 & -5 & 0 \end{bmatrix}, \quad \mathbf{b} = \begin{bmatrix} -2 \\ -15 \\ -8 \end{bmatrix}$$
  $$\det(A) = (0 + (-6) + (45)) - (0 + (-30) + (0)) = 39 - (-30) = 69$$
  $$\det(A_r) = \begin{vmatrix} -2 & 1 & -3 \\ -15 & 0 & -1 \\ -8 & -5 & 0 \end{vmatrix} = (0 + (8) + (-225)) - (0 + (-10) + (0)) = -217 - (-10) = -207$$
  $$\det(A_s) = \begin{vmatrix} -6 & -2 & -3 \\ 3 & -15 & -1 \\ 6 & -8 & 0 \end{vmatrix} = (0 + (12) + (72)) - (270 + (-48) + (0)) = 84 - 222 = -138$$
  $$\det(A_t) = \begin{vmatrix} -6 & 1 & -2 \\ 3 & 0 & -15 \\ 6 & -5 & -8 \end{vmatrix} = (0 + (-90) + (30)) - (0 + (-450) + (-24)) = -60 - (-474) = 414$$
  $$r = \frac{\det(A_r)}{\det(A)} = \frac{-207}{69} = -3, \quad s = \frac{\det(A_s)}{\det(A)} = \frac{-138}{69} = -2, \quad t = \frac{\det(A_t)}{\det(A)} = \frac{414}{69} = 6$$
- **Resultado:**
  $$(r, s, t) = (-3, -2, 6)$$

---

### 60) Sistema de ecuaciones
$$\begin{cases} 5a + 4b = -16 \\ 2a + 4b + 4c = -24 \\ 6a + c = -2 \end{cases}$$

- **Procedimiento:**
  $$A = \begin{bmatrix} 5 & 4 & 0 \\ 2 & 4 & 4 \\ 6 & 0 & 1 \end{bmatrix}, \quad \mathbf{b} = \begin{bmatrix} -16 \\ -24 \\ -2 \end{bmatrix}$$
  $$\det(A) = (20 + (96) + (0)) - (0 + (0) + (8)) = 116 - 8 = 108$$
  $$\det(A_a) = \begin{vmatrix} -16 & 4 & 0 \\ -24 & 4 & 4 \\ -2 & 0 & 1 \end{vmatrix} = (-64 + (-32) + (0)) - (0 + (0) + (-96)) = -96 - (-96) = 0$$
  $$\det(A_b) = \begin{vmatrix} 5 & -16 & 0 \\ 2 & -24 & 4 \\ 6 & -2 & 1 \end{vmatrix} = (-120 + (-384) + (0)) - (0 + (-40) + (-32)) = -504 - (-72) = -432$$
  $$\det(A_c) = \begin{vmatrix} 5 & 4 & -16 \\ 2 & 4 & -24 \\ 6 & 0 & -2 \end{vmatrix} = (-40 + (-576) + (0)) - (-384 + (0) + (-16)) = -616 - (-400) = -216$$
  $$a = \frac{\det(A_a)}{\det(A)} = \frac{0}{108} = 0, \quad b = \frac{\det(A_b)}{\det(A)} = \frac{-432}{108} = -4, \quad c = \frac{\det(A_c)}{\det(A)} = \frac{-216}{108} = -2$$
- **Resultado:**
  $$(a, b, c) = (0, -4, -2)$$

---

# Resuelve las siguientes ecuaciones matriciales

### 61) Ecuación matricial
$$\begin{bmatrix} 0 & 0 \\ 5 & -5 \end{bmatrix} X - \begin{bmatrix} 6 \\ 2 \end{bmatrix} = \begin{bmatrix} -6 \\ 8 \end{bmatrix}$$

- **Procedimiento:**
  $$\begin{bmatrix} 0 & 0 \\ 5 & -5 \end{bmatrix} X = \begin{bmatrix} -6 \\ 8 \end{bmatrix} + \begin{bmatrix} 6 \\ 2 \end{bmatrix} = \begin{bmatrix} 0 \\ 10 \end{bmatrix}$$
  Sea $A = \begin{bmatrix} 0 & 0 \\ 5 & -5 \end{bmatrix}$. Calculamos su determinante:
  $$\det(A) = (0)(-5) - (0)(5) = 0$$
  Como $\det(A) = 0$, la matriz $A$ es singular y **no tiene inversa**. Si $X = \begin{bmatrix} x_1 \\ x_2 \end{bmatrix}$, la ecuación equivale a $5x_1 - 5x_2 = 10 \implies x_1 - x_2 = 2$.
- **Resultado:**
  No tiene solución única ($\det(A) = 0$, matriz singular). Infinitas soluciones de la forma $X = \begin{bmatrix} t + 2 \\ t \end{bmatrix}$ para $t \in \mathbb{R}$.

---

### 62) Ecuación matricial
$$\begin{bmatrix} 10 & 5 \\ 2 & 0 \end{bmatrix} Z + \begin{bmatrix} -1 & 1 \\ -2 & -7 \end{bmatrix} = \begin{bmatrix} 29 & 16 \\ 14 & -7 \end{bmatrix}$$

- **Procedimiento:**
  $$\begin{bmatrix} 10 & 5 \\ 2 & 0 \end{bmatrix} Z = \begin{bmatrix} 29 & 16 \\ 14 & -7 \end{bmatrix} - \begin{bmatrix} -1 & 1 \\ -2 & -7 \end{bmatrix} = \begin{bmatrix} 30 & 15 \\ 16 & 0 \end{bmatrix}$$
  Sea $A = \begin{bmatrix} 10 & 5 \\ 2 & 0 \end{bmatrix}$:
  $$\det(A) = (10)(0) - (5)(2) = -10$$
  $$A^{-1} = \frac{1}{-10} \begin{bmatrix} 0 & -5 \\ -2 & 10 \end{bmatrix} = \begin{bmatrix} 0 & \frac{1}{2} \\ \frac{1}{5} & -1 \end{bmatrix}$$
  $$Z = A^{-1} \begin{bmatrix} 30 & 15 \\ 16 & 0 \end{bmatrix} = \begin{bmatrix} 0 & \frac{1}{2} \\ \frac{1}{5} & -1 \end{bmatrix} \begin{bmatrix} 30 & 15 \\ 16 & 0 \end{bmatrix} = \begin{bmatrix} 8 & 0 \\ -10 & 3 \end{bmatrix}$$
- **Resultado:**
  $$Z = \begin{bmatrix} 8 & 0 \\ -10 & 3 \end{bmatrix}$$

---

### 63) Ecuación matricial
$$\begin{bmatrix} 6 \\ 0 \end{bmatrix} = \begin{bmatrix} -3 & -2 \\ 7 & 8 \end{bmatrix} C + \begin{bmatrix} 5 \\ -11 \end{bmatrix}$$

- **Procedimiento:**
  $$\begin{bmatrix} -3 & -2 \\ 7 & 8 \end{bmatrix} C = \begin{bmatrix} 6 \\ 0 \end{bmatrix} - \begin{bmatrix} 5 \\ -11 \end{bmatrix} = \begin{bmatrix} 1 \\ 11 \end{bmatrix}$$
  Sea $A = \begin{bmatrix} -3 & -2 \\ 7 & 8 \end{bmatrix}$:
  $$\det(A) = (-3)(8) - (-2)(7) = -24 + 14 = -10$$
  $$A^{-1} = \frac{1}{-10} \begin{bmatrix} 8 & 2 \\ -7 & -3 \end{bmatrix}$$
  $$C = -\frac{1}{10} \begin{bmatrix} 8 & 2 \\ -7 & -3 \end{bmatrix} \begin{bmatrix} 1 \\ 11 \end{bmatrix} = -\frac{1}{10} \begin{bmatrix} 8 + 22 \\ -7 - 33 \end{bmatrix} = -\frac{1}{10} \begin{bmatrix} 30 \\ -40 \end{bmatrix} = \begin{bmatrix} -3 \\ 4 \end{bmatrix}$$
- **Resultado:**
  $$C = \begin{bmatrix} -3 \\ 4 \end{bmatrix}$$

---

### 64) Ecuación matricial
$$\begin{bmatrix} 6 & -37 \\ -4 & -47 \end{bmatrix} = \begin{bmatrix} 11 & -2 \\ 5 & -2 \end{bmatrix} - \left( \begin{bmatrix} -2 & 3 \\ -3 & 3 \end{bmatrix} Y \right)$$

- **Procedimiento:**
  $$\begin{bmatrix} -2 & 3 \\ -3 & 3 \end{bmatrix} Y = \begin{bmatrix} 11 & -2 \\ 5 & -2 \end{bmatrix} - \begin{bmatrix} 6 & -37 \\ -4 & -47 \end{bmatrix} = \begin{bmatrix} 5 & 35 \\ 9 & 45 \end{bmatrix}$$
  Sea $A = \begin{bmatrix} -2 & 3 \\ -3 & 3 \end{bmatrix}$:
  $$\det(A) = (-2)(3) - (3)(-3) = -6 + 9 = 3$$
  $$A^{-1} = \frac{1}{3} \begin{bmatrix} 3 & -3 \\ 3 & -2 \end{bmatrix}$$
  $$Y = \frac{1}{3} \begin{bmatrix} 3 & -3 \\ 3 & -2 \end{bmatrix} \begin{bmatrix} 5 & 35 \\ 9 & 45 \end{bmatrix} = \frac{1}{3} \begin{bmatrix} 15 - 27 & 105 - 135 \\ 15 - 18 & 105 - 90 \end{bmatrix} = \frac{1}{3} \begin{bmatrix} -12 & -30 \\ -3 & 15 \end{bmatrix} = \begin{bmatrix} -4 & -10 \\ -1 & 5 \end{bmatrix}$$
- **Resultado:**
  $$Y = \begin{bmatrix} -4 & -10 \\ -1 & 5 \end{bmatrix}$$

---

### 65) Ecuación matricial
$$\begin{bmatrix} -23 & -5 \\ 31 & -5 \end{bmatrix} = \begin{bmatrix} -2 & 5 \\ 2 & -6 \end{bmatrix} C - \begin{bmatrix} -3 & -2 \\ 3 & 9 \end{bmatrix}$$

- **Procedimiento:**
  $$\begin{bmatrix} -2 & 5 \\ 2 & -6 \end{bmatrix} C = \begin{bmatrix} -23 & -5 \\ 31 & -5 \end{bmatrix} + \begin{bmatrix} -3 & -2 \\ 3 & 9 \end{bmatrix} = \begin{bmatrix} -26 & -7 \\ 34 & 4 \end{bmatrix}$$
  Sea $A = \begin{bmatrix} -2 & 5 \\ 2 & -6 \end{bmatrix}$:
  $$\det(A) = (-2)(-6) - (5)(2) = 12 - 10 = 2$$
  $$A^{-1} = \frac{1}{2} \begin{bmatrix} -6 & -5 \\ -2 & -2 \end{bmatrix}$$
  $$C = \frac{1}{2} \begin{bmatrix} -6 & -5 \\ -2 & -2 \end{bmatrix} \begin{bmatrix} -26 & -7 \\ 34 & 4 \end{bmatrix} = \frac{1}{2} \begin{bmatrix} 156 - 170 & 42 - 20 \\ 52 - 68 & 14 - 8 \end{bmatrix} = \frac{1}{2} \begin{bmatrix} -14 & 22 \\ -16 & 6 \end{bmatrix} = \begin{bmatrix} -7 & 11 \\ -8 & 3 \end{bmatrix}$$
- **Resultado:**
  $$C = \begin{bmatrix} -7 & 11 \\ -8 & 3 \end{bmatrix}$$

---

### 66) Ecuación matricial
$$\begin{bmatrix} 11 & 9 \\ 4 & -8 \end{bmatrix} + \begin{bmatrix} 2 & 6 \\ -1 & -1 \end{bmatrix} X = \begin{bmatrix} 1 & -13 \\ 7 & -5 \end{bmatrix}$$

- **Procedimiento:**
  $$\begin{bmatrix} 2 & 6 \\ -1 & -1 \end{bmatrix} X = \begin{bmatrix} 1 & -13 \\ 7 & -5 \end{bmatrix} - \begin{bmatrix} 11 & 9 \\ 4 & -8 \end{bmatrix} = \begin{bmatrix} -10 & -22 \\ 3 & 3 \end{bmatrix}$$
  Sea $A = \begin{bmatrix} 2 & 6 \\ -1 & -1 \end{bmatrix}$:
  $$\det(A) = (2)(-1) - (6)(-1) = -2 + 6 = 4$$
  $$A^{-1} = \frac{1}{4} \begin{bmatrix} -1 & -6 \\ 1 & 2 \end{bmatrix}$$
  $$X = \frac{1}{4} \begin{bmatrix} -1 & -6 \\ 1 & 2 \end{bmatrix} \begin{bmatrix} -10 & -22 \\ 3 & 3 \end{bmatrix} = \frac{1}{4} \begin{bmatrix} 10 - 18 & 22 - 18 \\ -10 + 6 & -22 + 6 \end{bmatrix} = \frac{1}{4} \begin{bmatrix} -8 & 4 \\ -4 & -16 \end{bmatrix} = \begin{bmatrix} -2 & 1 \\ -1 & -4 \end{bmatrix}$$
- **Resultado:**
  $$X = \begin{bmatrix} -2 & 1 \\ -1 & -4 \end{bmatrix}$$

---

### 67) Ecuación matricial
$$\begin{bmatrix} -25 \\ -9 \end{bmatrix} = \begin{bmatrix} -2 \\ 10 \end{bmatrix} + \begin{bmatrix} -4 & -11 \\ -2 & -7 \end{bmatrix} Y$$

- **Procedimiento:**
  $$\begin{bmatrix} -4 & -11 \\ -2 & -7 \end{bmatrix} Y = \begin{bmatrix} -25 \\ -9 \end{bmatrix} - \begin{bmatrix} -2 \\ 10 \end{bmatrix} = \begin{bmatrix} -23 \\ -19 \end{bmatrix}$$
  Sea $A = \begin{bmatrix} -4 & -11 \\ -2 & -7 \end{bmatrix}$:
  $$\det(A) = (-4)(-7) - (-11)(-2) = 28 - 22 = 6$$
  $$A^{-1} = \frac{1}{6} \begin{bmatrix} -7 & 11 \\ 2 & -4 \end{bmatrix}$$
  $$Y = \frac{1}{6} \begin{bmatrix} -7 & 11 \\ 2 & -4 \end{bmatrix} \begin{bmatrix} -23 \\ -19 \end{bmatrix} = \frac{1}{6} \begin{bmatrix} 161 - 209 \\ -46 + 76 \end{bmatrix} = \frac{1}{6} \begin{bmatrix} -48 \\ 30 \end{bmatrix} = \begin{bmatrix} -8 \\ 5 \end{bmatrix}$$
- **Resultado:**
  $$Y = \begin{bmatrix} -8 \\ 5 \end{bmatrix}$$

---

### 68) Ecuación matricial
$$\begin{bmatrix} 0 \\ -4 \end{bmatrix} - \left( \begin{bmatrix} 3 & 2 \\ 1 & 3 \end{bmatrix} X \right) = \begin{bmatrix} 9 \\ 6 \end{bmatrix}$$

- **Procedimiento:**
  $$\begin{bmatrix} 3 & 2 \\ 1 & 3 \end{bmatrix} X = \begin{bmatrix} 0 \\ -4 \end{bmatrix} - \begin{bmatrix} 9 \\ 6 \end{bmatrix} = \begin{bmatrix} -9 \\ -10 \end{bmatrix}$$
  Sea $A = \begin{bmatrix} 3 & 2 \\ 1 & 3 \end{bmatrix}$:
  $$\det(A) = (3)(3) - (2)(1) = 9 - 2 = 7$$
  $$A^{-1} = \frac{1}{7} \begin{bmatrix} 3 & -2 \\ -1 & 3 \end{bmatrix}$$
  $$X = \frac{1}{7} \begin{bmatrix} 3 & -2 \\ -1 & 3 \end{bmatrix} \begin{bmatrix} -9 \\ -10 \end{bmatrix} = \frac{1}{7} \begin{bmatrix} -27 + 20 \\ 9 - 30 \end{bmatrix} = \frac{1}{7} \begin{bmatrix} -7 \\ -21 \end{bmatrix} = \begin{bmatrix} -1 \\ -3 \end{bmatrix}$$
- **Resultado:**
  $$X = \begin{bmatrix} -1 \\ -3 \end{bmatrix}$$
