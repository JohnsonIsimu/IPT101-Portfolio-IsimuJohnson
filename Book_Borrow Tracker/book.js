export const book = {
  title: "Java Script Basics",
  author: "Robert C. Martin",
  year: 2008,

  getBookInfo() {
    return `Book: "${this.title}" by ${this.author} (${this.year})`;
  }
};