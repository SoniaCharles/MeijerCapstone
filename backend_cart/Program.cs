using backend_cart.CartCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddTransient<ICartService, CartService>();

builder.Services.AddControllers();

var app = builder.Build();

app.UseRouting();

app.UseEndpoints(point => {point.MapControllers();});




app.Run();

