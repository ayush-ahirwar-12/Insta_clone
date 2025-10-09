export const emailTempelate =  ({username,resetLink}) => {
      return `
          <div>
        <h1>Helo${username}</h1>
        <p>Click here to reset your password <a href="${resetLink}">resetLink</a></p>
    </div>
      `
} 