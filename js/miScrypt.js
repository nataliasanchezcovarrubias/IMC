class CalculadoraIMC{
    constructor(peso, altura) {
        this.peso = peso;
        this.altura = altura;
    }
    calcularIMC(){
        return this.peso / (this.altura * this.altura);}

 determinarCategoria(){
    const imc = this.calcularIMC();
    if (imc < 18.5){
        return{
              categoria: "Bajo de peso",
             imagen: "images/bajo.jpg",
             mensaje: "Estas un poco por debajo de tu peso"
            };
        }else if (imc >= 18.5 && imc < 25){
            return{
                categoria: "Peso normal", 
                imagen: "images/normal.jpg",
                mensaje: "Estas en tu peso ideal"
            };
        }else if (imc >= 25 && imc < 30){
            return{
                categoria: "Sobrepeso",
                imagen: "images/sobrepeso.jpg",
                mensaje: "Necesitas hacer ejercicio"
            };
        }else if (imc >= 30 && imc < 35){
            return{
                categoria: "Obesidad l",
                imagen: "images/obesidad1.jpeg",
                mensaje: "Necesitas hacer mas ejercicio y comer bien"
            };
        }else if (imc >= 35 && imc < 40){
            return{
                categoria: "Obesidad ll",
                imagen: "images/obecidad2.jpg",
                mensaje: "Necesitas hacer aun mas ejercicio y comer muy bien"
            };
        }else{
            return{
                categoria: "Obesidad lll",
                imagen: "images/obesidad3.png",
                mensaje: "Recomendable una visita al nutriologo"
            };
        }
    }
}

document.getElementById('calcular').addEventListener('click', function() {
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);
    if (peso > 0 && altura > 0) {
        const calculadora = new CalculadoraIMC(peso, altura);
        const imc = calculadora.calcularIMC();
        const categoriaInfo = calculadora.determinarCategoria();
        document.getElementById('imcResultado').innerHTML = 'IMC: ' + imc.toFixed(2);
        document.getElementById('categoria').innerHTML = 'Categoría: ' + categoriaInfo.categoria + '<br>' + categoriaInfo.mensaje;
        const imagen = document.getElementById('imagenCategoria');
        imagen.src = categoriaInfo.imagen;
        imagen.style.display = 'block';
    }
});