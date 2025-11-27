import { Link } from "react-router-dom";

interface BookCartProps {
  id: string;
  image: string;
  title: string;
  price: number;
}

const BookCart: React.FC<BookCartProps> = ({ id, image, title, price }) => {
  return (
    <Link to={`product/${id}`}>
      <div className="border p-2 w-[120px] md:w-full">
        <img
          src={image}
          alt={title}
          className=" h-17 w-20 md:w-full md:h-50 "
        />
        <h2>{title}</h2>
        <p>${price}</p>
      </div>
    </Link>
  );
};

export default BookCart;
