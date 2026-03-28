import {useState} from "react";
import {produce} from "immer";

export default function App() {
    const [values, setValues] = useState({
        a: {
            b: {
                c: {
                    d: 1
                }
            }
        }
    });

    //     setValues((prev) => ({
    //         ...prev,
    //         a: {
    //             ...prev.a,
    //             b: {
    //                 ...prev.a.b,
    //                 c: {
    //                     ...prev.a.b.c,
    //                     d: prev.a.b.c.d + 1,
    //                 },
    //             },
    //         },
    //     }));
    // };

    const handlePlusOne = () => {
        setValues(
            produce((draft) => {
                draft.a.b.c.d += 1;
            })
        );
    };

    return (
        <div>
            <div>
                <div style={{padding: 20}}>
                    <h1>{values.a.b.c.d}</h1>
                    <button onClick={handlePlusOne}>+1</button>
                </div>
            </div>
        </div>
    );
}