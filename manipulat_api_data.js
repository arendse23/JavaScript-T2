async function main() {
  const url = "https://matthew-dean-brown.github.io/lifechoices_api/";
  const targetGenre = "Fantasy";

  // TODO: Fetch all books and use filter() to keep only the Fantasy books
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP ERROR: ${response.status}`);
    }

    const data = await response.json();
    const fantasyBooks = data.books.filter(function (book) {
      return book.genre === targetGenre;
    });
    console.log("Filtered books:", fantasyBooks);
  } catch (error) {
    console.error("Failed to fetch or filter books:", error.message);
  }

  // TODO: Use sort() to order the books by rating, highest first
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP ERROR: ${response.status}`);
    }

    const data = await response.json();
    const sortedByRating = data.books.sort(function (b, a) {
      return a.rating - b.rating;
    });
    console.log("Sorted by ratings:", sortedByRating);
  } catch (error) {
    console.error("Failed to fetch or sort books:", error.message);
  }

  // TODO: Use find() to get the first book published before 1950
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP ERROR: ${response.status}`);
    }

    const data = await response.json();
    const pre1950Book = data.books.find(function (book) {
      return book.year < 1950;
    });

    if (!pre1950Book) {
      console.log("No matched book published before 1950 was found.");
    } else {
      console.log("First book published before 1950:", pre1950Book);
      console.log(pre1950Book.title, pre1950Book.year);
    }
  } catch (error) {
    console.error("Failed to fetch or find book:", error.message);
  }

  // TODO: Use reduce() to work out the average number of pages, rounded to one decimal place
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP ERROR: ${response.status}`);
    }

    const data = await response.json();
    const books = data.books;

    if (!Array.isArray(books) || books.length === 0) {
      console.log("No books available to calculate average pages.");
    } else {
      const totalPages = books.reduce(function (total, book) {
        return total + book.pages;
      }, 0);

      const averagePages = totalPages / books.length;
      const roundedAverage = Math.round(averagePages * 10) / 10;

      console.log("Total pages:", totalPages);
      console.log("Average pages (rounded to 1 decimal):", roundedAverage);
    }
  } catch (error) {
    console.error("Failed to fetch or calculate average pages:", error.message);
  }

  // TODO: Fetch the authors and add an authorName property to each book using its authorId
  const booksUrl = "https://matthew-dean-brown.github.io/lifechoices_api/";
  const authorsUrl = "https://matthew-dean-brown.github.io/lifechoices_api/";

  try {
    const [booksResponse, authorsResponse] = await Promise.all([
      fetch(booksUrl),
      fetch(authorsUrl)
    ]);

    if (!booksResponse.ok) {
      throw new Error(`Books HTTP ERROR: ${booksResponse.status}`);
    }
    if (!authorsResponse.ok) {
      throw new Error(`Authors HTTP ERROR: ${authorsResponse.status}`);
    }

    const [booksData, authorsData] = await Promise.all([
      booksResponse.json(),
      authorsResponse.json()
    ]);

    const books = Array.isArray(booksData) ? booksData : booksData.books;
    const authors = Array.isArray(authorsData) ? authorsData : authorsData.authors;

    const authorLookup = authors.reduce(function (map, author) {
      map[author.id] = author.name;
      return map;
    }, {});

    const booksWithAuthors = books.map(function (book) {
      return {
        ...book,
        authorName: authorLookup[book.authorId] ?? "Unknown Author"
      };
    });

    console.log("Books with authorName:", booksWithAuthors);
  } catch (error) {
    console.error("Failed to fetch books or authors:", error.message);
  }

  // TODO: Fetch a single author by id (/authors/6) and use filter() on the books to list the titles they wrote
  const books1Url = "https://matthew-dean-brown.github.io/lifechoices_api/";
 const author1Url = "https://matthew-dean-brown.github.io/lifechoices_api/";
 const targetAuthorId = 6;

  try {
    const [booksResponse, authorResponse] = await Promise.all([
      fetch(books1Url),
      fetch(author1Url)
    ]);

    if (!booksResponse.ok) {
      throw new Error(`Books HTTP ERROR: ${booksResponse.status}`);
    }
    if (!authorResponse.ok) {
      throw new Error(`Author HTTP ERROR: ${authorResponse.status}`);
    }

    const [booksData, authorData] = await Promise.all([
      booksResponse.json(),
      authorResponse.json()
    ]);

    const books = Array.isArray(booksData) ? booksData : booksData.books;

    const author = Array.isArray(authorData.authors)
      ? authorData.authors.find(function (a) {
          return a.id === targetAuthorId;
        })
      : (authorData.author ?? authorData);

    const booksByAuthor = books.filter(function (book) {
      return book.authorId === targetAuthorId; 
    });

    const titles = booksByAuthor.map(function (book) {
      return book.title;
    });

    console.log(`Author: ${author?.name ?? "ID " + targetAuthorId}`);
    console.log("Titles:", titles);
  } catch (error) {
    console.error("Failed to fetch author or books:", error.message);
  }

  // TODO: Fetch the loans for one member using a query string (/loans?memberId=1) and log how many books they have borrowed

  const BASE_URL = "https://matthew-dean-brown.github.io/lifechoices_api/";

    async function logBorrowedBookCount(memberId) {
  try {
    // Fetch the loans for one member using a query string
    const response = await fetch(`${BASE_URL}/loans?memberId=${memberId}`);

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const loans = await response.json();

    // Log how many books they have borrowed
    console.log(`Member ${memberId} has borrowed ${loans.length} book(s).`);
  } catch (error) {
    console.error("Could not fetch loans:", error.message);
  }
}

logBorrowedBookCount(1);
}
main();