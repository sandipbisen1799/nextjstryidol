import './globals.css'

export const metadata = {
  title: 'About Us – Tryidol Technologies',
  description: 'At Tryidol, we combine expertise, innovation, and a client-focused approach to deliver exceptional digital solutions and business automation services.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}