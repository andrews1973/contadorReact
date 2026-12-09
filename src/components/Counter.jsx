import { useState } from 'react'

export const Counter = ({ valor = 5 }) => {

    const [contador, setcontador] = useState(valor)

    const imcremetar = () => {
        console.log('Has hecho clic en el botón incrementar');
        setcontador((contador) => contador + 1)
    };

    const decrementar = () => {
        console.log('Has hecho clic en el botón decrementar');
        setcontador(contador - 1)
    };

    const reset = () => {
        console.log('Has hecho clic en el botón reset');
        setcontador((contador) => contador = 0)
    };

    return (
        <>
            <h1>Contador <span>{contador}</span></h1>
            <div className='botones'>
                <button onClick={imcremetar}>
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