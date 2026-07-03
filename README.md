# Experiencia durante el desarrollo

La mayor investigación tuve que hacerla con React Native, principalmente en lo concerniente a estilos y componentes. Armé una tablita de equivalencias entre tags html y componentes de React Native para facilitarme el proceso.

Por otro lado, también me costó un poco setear el ambiente de desarrollo local con Android Studio, pero por suerte hoy es más fácil que hace un par de años cuando lo hice por primera vez.

Tanto en React como React-Native armé una carpeta compartida en la que dejé algunos componentes reutilizables y funciones para manejar la moneda y las fechas.

Para React-Native armé una carpeta de estilos globales. Pasé lo que hice en los estilos globales de css a un objeto js. Para facilitarme un poco más el desarrollo, utilicé más los tokens que los estilos componentizados de globalStyles.

Para React y Html+CSS utilicé la metodología BEM, con varibales globales y algunos estilos utilitarios.

Sobre las listas en React Native, tomé la siguiente decisión: rendericé las listas con  array.map, porque era más práctico a la hora de mantener la legibilidad de la estructura de componentes. Entiendo que FlatList es ideal para renderizar listas largas que se cargan dinámicamente, pero considerando que esto es un ejercicio que no ameritaba eso y que quizá una lista de esas características se podría mostrar al hacer click en "Ver más movimientos", decidí irme por el convencional array.map

## Preguntas

1. ¿Qué diferencias encontraste entre HTML y JSX?

	HTML es el marcado propio del navegador. El navegador puede interpretarlo directamente sin recurrir a terceros. En cambio, JSX es un javascript que simula ser HTML. El navegador no puede acceder directamente  él. React necesita traducir o transpilar este código a html para que el navegador lo procese.

2. ¿Qué ventajas te dio separar la pantalla en componentes?

	La principal ventaja es mantener el código limpio y legible, separando la lógica de cada uno de los componentes en sus propios archivos. Esto permite no solo una lectura rápida del componente y su lógica, sino que también te permite modularizar estilos y evitar que estos choquen. También, al entrar a vistas centrales como el de una page, se puede leer el marcado de forma más declarativa y simple. Por ejemplo, la card del balance que desarrollé, al entrar al app.js solo se ve su nombre con la propiedades que requiere, abstrayendo en una primera instancia jsx que se necesita para construirla.

3. ¿Qué diferencias encontraste entre estilizar en CSS y en React Native?

	React Native, al no ser ejecutado dentro de un navegador, es incapaz de leer archivos css. La solución que propone es manejar los estilos como objetos. Estos estilos se le pasan a los componentes de React Native a través de la propiedad "style", parecido a como se puede hacer en html cuando escribimos estilos in-line.

4. ¿Por qué en React Native no existen etiquetas como div o p?

	Esta pregunta está conectada con la anterior. Como la aplicación no corre dentro de un navegador, capaz de interpretar los elementos html, React necesita utilizar componentes nativos de cada sistema. Para ello nos ofrece una serie de componentes que son compilados luego a los elementos nativos de cada sistema.

5. ¿Cuándo elegirías renderizar una lista con map() y cuándo utilizarías FlatList?

	Este problema me lo encontré al tratar de renderizar la lista de movimientos. Entiendo que FlatList sirve para renderizar listas dinámicas con muchos elementos. Es más eficiente porque solo renderiza lo que necesita mostrar. En cambio, cuando renderizamos con array.map, la aplicacion se ve obligada a renderizar todos elementos, sin importar si se ven o no, lo que ocasiones problemas de rendimiento de la app.

	- Array.map sirve para renderizar elementos estáticas
	- FlatList sirve para renderizar elementos dinámicos

6. ¿Qué parte del ejercicio requirió mayor investigación?

	La parte del ejercicio que fue más demandante fue la de React Native, por dos cosas: 1) levantar el entorno de desarrollo y 2) recordar cómo funcionaba el SafeAreaView, para evitar que algunos elementos se renderizaran sobre el notch o sobre la barra de notificaciones.

	Por suerte, esta vez fue mucho más fácil instalar el Android Studio y levantar un dispositivo. Recuerdo que hace un par de años, cuando desarrollé una aplicación de prueba, me costó un poco setear todo el entorno de desarrollo.

7. Si tu experiencia previa es Angular, ¿qué conceptos te resultaron familiares y cuáles te parecieron diferentes?

	La mayoría de los framworks frontend se enfrentan a los mismos problemas con soluciones que, si bien no son similares, son equivalentes. Todos estos framworks buscan mantener componentes reactivos, con estados internos que al mutar los componentes se vuelven a renderizar. También comparten elementos como los inputs y los outputs de cada componente, que en el caso de React se reducen a las props.

	Por otra parte, a diferencia de Angular, tanto react como react-native, al ser librerías, no restringen a los usuarios a un exclusivo flujo de trabajo. Esto puede ser una ventaja o una desventaja, según por donde se lo mire. Es una ventaja porque te permite mucha agilidad y un inicio rápido para codear. Pero puede ser una desventaje si consideramos que tenemos que instalar librerías de terceros para solucionar problemas frecuentes.

	Dicho esto, entiendo que hoy pocas veces se usa react sin pasar por un framework, como Next o como Expo.