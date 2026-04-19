import { useEffect, useState } from "react";
import axios from "axios";

const Page = () => {
  const [apiData, setapiData] = useState([]);
  const [index, setindex] = useState(1);
  const [loading, setloading] = useState(true)

  const getData = async () => {
    try {
        setloading(true);
      const response = await axios.get(
        `https://picsum.photos/v2/list?page=${index}&limit=10`
      );
      setapiData(response.data);
    } catch (error) {
      console.log("Error fetching data:", error);
    }
    finally{
        setloading(false);
    }
  };

  useEffect(() => {
    getData();
  }, [index]);

  return (
    <div className="bg-black min-h-screen text-white w-full p-4 flex flex-col justify-between">
      <div className="p-4">
        <h1 className="font-bold text-3xl underline underline-offset-10 text-center mb-10">
          Photos Gallery
        </h1>

        {loading? (<h3 className="text-gray-400 text-center text-xl">Loading...</h3>):(
            <div className="flex flex-wrap gap-10 rounded-2xl justify-center items-center mt-5">
          {apiData.map((el, idx) => {
            return (
              <div key={idx}>
                <a href={el.url} target="_blank" rel="noreferrer">
                  <div className="h-56 w-48 bg-white rounded-2xl overflow-hidden">
                    <img
                      className="h-40 w-full object-cover"
                      src={el.download_url}
                      alt={el.author}
                    />
                    <h3 className="font-semibold text-center text-black p-2 text-sm">
                      {el.author}
                    </h3>
                  </div>
                </a>
              </div>
            );
          })}
        </div>)
         }

    
      </div>

      <div className="flex gap-5 justify-center items-center mt-8">
        <button
          disabled={index === 1}
          style={{ opacity: index === 1 ? 0.6 : 1 }}
          onClick={() => {
            if (index > 1) {
              setindex(index - 1);
            }
          }}
          className="bg-white text-black text-center rounded-xl p-2 w-20"
        >
          Prev
        </button>

        <h3>Page {index}</h3>

        <button
          onClick={() => {
            setindex(index + 1);
          }}
          className="bg-white text-black text-center rounded-xl p-2 w-20"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Page;