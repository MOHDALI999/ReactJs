import { useEffect, useState } from "react"

function DogImg() {
    const [image, setImage] = useState([]);
    useEffect(() => {
        const url = "https://images.dog.ceo/breeds/retriever-curly/n02099429_907.jpg";
        const FetchDog = async () => {
            const DogImage = await fetch(url);
            const data = await DogImage.blob();
            const formate = URL.createObjectURL(data);
            console.log(data);
            setImage(formate);
            return () => {
                if (imageUrl) {
                    URL.revokeObjectURL(image);
                }
            };

        }
        FetchDog()
    }, [])
    return (
        <div>
            <img src={image} alt="Dog Image" style={{ width: "300px", height: "300px" }} />
        </div>
    )
}

export default DogImg
