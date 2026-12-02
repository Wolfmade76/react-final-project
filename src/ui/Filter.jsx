
export default function Filter({ genre, setGenre }) {


  const genres = [
    "All",
    "Action",
    "Adventure",
    "Animation",
    "Comedy",
    "Crime",
    "Drama",
    "Fantasy",
    "Horror",
    "Mystery",
    "Romance",
  ];

  return (

    <div className="filter">


      <select
        value={genre}

        onChange={(e) => setGenre(e.target.value)}
      >

        {genres.map(item => (

          <option key={item} value={item}>
            {item}
          </option>

        ))}

      </select>

    </div>

  );

}