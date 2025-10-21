
        function fngeo() {
            let datovariable = document.getElementById("txtdato").value;
            console.log("ingresaste el dato:", datovariable);
        }

        function calcular(operacion) {
            let numero1 = Number(document.querySelector("#txtnum1").value);
            let numero2 = Number(document.querySelector("#txtnum2").value);

            if (isNaN(numero1) || isNaN(numero2)) {
                alert("Por favor ingresa números válidos.");
                return;
            }

            let resultado;

            switch (operacion) {
                case 'suma':
                    resultado = numero1 + numero2;
                    break;
                case 'resta':
                    resultado = numero1 - numero2;
                    break;
                case 'multiplicacion':
                    resultado = numero1 * numero2;
                    break;
                case 'division':
                    if (numero2 === 0) {
                        alert("Error: División entre cero no permitida");
                        return;
                    }
                    resultado = numero1 / numero2;
                    break;
                default:
                   
                    return;zz
            }

            alert(`El resultado de la ${operacion} es: ${resultado}`);
            console.log(`El resultado de la ${operacion} es: ${resultado}`);
        }
   