
import { useState } from 'react'

export const CounterMaxMin = ({
    valor = 5,
    maxValor = 20,
    minValor = 0
}) => {

    const [contador, setcontador] = useState(valor)

    const incrementar = () => {
        console.log('Has hecho clic en el botón incrementar')

        setcontador((contador) => {
            if (contador + 3 > maxValor) {
                return maxValor
            }

            return contador + 3
        })
    }

    const decrementar = () => {
        console.log('Has hecho clic en el botón decrementar')

        setcontador((contador) => {
            if (contador - 3 < minValor) {
                return minValor
            }

            return contador - 3
        })
    }

    const reset = () => {
        console.log('Has hecho clic en el botón reset')

        setcontador(minValor)
    }

    return (
        <>
            <h1>
                Contador <span>{contador}</span>
            </h1>

            <h2>
                LIMITES ENTRE <span>{minValor}</span> Y <span>{maxValor}</span>
            </h2>

            <div className='botones'>
                <button onClick={incrementar}>
                    Incrementar
                </button>

                <button onClick={decrementar}>
                    Decrementar
                </button>

                <button onClick={reset}>
                    Reset
                </button>
            </div>
        </>
    )
}
