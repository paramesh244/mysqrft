export const HeroGraphics = () => {
    return (
        <div className="h-full w-full absolute top-0 left-0 -z-10 overflow-hidden bg-white">
            {/* Professional background image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: 'url(https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2000&q=80)',
                }}
            />
        </div>
    )
}
