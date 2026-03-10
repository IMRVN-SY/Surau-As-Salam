import './globals.css'

export const metadata = {
    title: 'Masjid Al-Ikhlas | Dashboard',
    description: 'Manage users, donations, and events',
}

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className="bg-gray-50 min-h-screen font-sans text-gray-900 antialiased">
                {children}
            </body>
        </html>
    )
}
