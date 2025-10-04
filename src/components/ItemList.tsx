import {useEffect, useState} from "react";

type Item = {
    name: string,
    id: number,
    createdAt: string,
}



export default function ItemList() {

    const fetchItems = async (pageNumber: number) => {
        setIsLoading(true);
        setError(null);
        try {
            const res = await fetch(`http://localhost:3001/items?page=${pageNumber}`);
            if (!res.ok) throw new Error("Failed to fetch");
            const data = await res.json();
            setItems(data.items);
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
            }
        } finally {
            setIsLoading(false);
        }
    };

    const [page, setPage] = useState(1);
    const [items, setItems] = useState<Item[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchItems(page);
    }, [page]);

    return (
        <>

            {
                isLoading ?
                    <div>LOADING</div> :
                    (
                        error ?
                            (
                                <>
                                    <div>{ `Message: ${error}` } </div>
                                    <button onClick={() => fetchItems(page)}>RETRY!</button>
                                </>
                            ) :
                            (
                                <>
                                    <ul>
                                        {
                                            items.map(item =>
                                                <li key={item.id}>{item.name}</li>
                                            )
                                        }
                                    </ul>
                                    <button onClick={() => setPage(prev => prev + 1)} >+</button>
                                    <button onClick={() => setPage(prev => prev - 1)} disabled={page === 1}>-</button>
                                </>
                            )
                    )
            }
        </>
    )
}