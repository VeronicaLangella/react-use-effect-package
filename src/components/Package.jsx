import { useEffect, useState } from 'react'

function Package() {

    const [width, setWidth] = useState("");
    const [height, setHeight] = useState("");
    const [depth, setDepth] = useState("");
    const [message, setMessage] = useState("");

    const fixedPrice = 12;

    useEffect(() => {

        const sum = Number(width) + Number(height) + Number(depth);

        const increasedSum = sum * 0.10;
        setMessage("il costo è :" + fixedPrice + "€");

        if (sum >= 150 && sum <= 750) {

            setMessage("il costo è :" + increasedSum.toFixed(2));
        } else if (sum > 750) {
            setMessage("Non è possibile spedire il pacco");
        }

    }, [width, height, depth]);


    return (

        <>
            <div className='container mt-5'>

                <h2 className='text-center mb-4'>Calcola costo di spedizione</h2>

                <form>

                    <div className='mb-3'>
                        <label className='form-label'> Larghezza (cm) </label>
                        <input type='number' className='form-control' value={width} onChange={(e) => setWidth(e.target.value)} />

                    </div>

                    <div className='mb-3'>
                        <label className='form-label'> Altezza (cm) </label>
                        <input type='number' className='form-control' value={height} onChange={(e) => setHeight(e.target.value)} />

                    </div>

                    <div className='mb-3'>
                        <label className='form-label'> Profondità (cm) </label>
                        <input type='number' className='form-control' value={depth} onChange={(e) => setDepth(e.target.value)} />

                    </div>

                </form>

                <div className='mt-4'>
                    <p> {message} </p>

                </div>

            </div>

        </>

    )
}
export default Package;