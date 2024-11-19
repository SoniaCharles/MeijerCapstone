using Brands.Core;
using Brands.DB;
using Products.Core;
using Products.DB;
using Cart.Core;
using Cart.DB;
using Stores.DB;
using Customers.DB;
using Transactions_Test.DB;
using Transactions_Test.core;
using UserBadges.DB;
using Coupons.DB;
using Coupons.Core;
using UserCoupons.DB;
using Microsoft.EntityFrameworkCore;



var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddDbContext<ProductDbContext>(o =>
    o.UseSqlServer(builder.Configuration.GetConnectionString("DB_CONNECTION_STRING")));
builder.Services.AddDbContext<BrandDbContext>(o =>
    o.UseSqlServer(builder.Configuration.GetConnectionString("DB_CONNECTION_STRING")));
builder.Services.AddDbContext<CartDbContext>(o =>
    o.UseSqlServer(builder.Configuration.GetConnectionString("DB_CONNECTION_STRING")));
builder.Services.AddDbContext<CustomersDbContext>(o =>
    o.UseSqlServer(builder.Configuration.GetConnectionString("DB_CONNECTION_STRING")));
builder.Services.AddDbContext<StoresDbContext>(o =>
    o.UseSqlServer(builder.Configuration.GetConnectionString("DB_CONNECTION_STRING")));
builder.Services.AddDbContext<Transactions_TestDbContext>(o =>
    o.UseSqlServer(builder.Configuration.GetConnectionString("DB_CONNECTION_STRING")));
builder.Services.AddDbContext<UserBadgesDbContext>(o =>
    o.UseSqlServer(builder.Configuration.GetConnectionString("DB_CONNECTION_STRING")));
builder.Services.AddDbContext<CouponsDbContext>(o =>
    o.UseSqlServer(builder.Configuration.GetConnectionString("DB_CONNECTION_STRING")));
builder.Services.AddDbContext<UserCouponsDbContext>(o =>
    o.UseSqlServer(builder.Configuration.GetConnectionString("DB_CONNECTION_STRING")));



builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddHttpClient();
builder.Services.AddDbContext<ProductDbContext>();
builder.Services.AddDbContext<BrandDbContext>();
builder.Services.AddDbContext<CartDbContext>();
builder.Services.AddDbContext<CustomersDbContext>();
builder.Services.AddDbContext<StoresDbContext>();
builder.Services.AddDbContext<Transactions_TestDbContext>();
builder.Services.AddDbContext<UserBadgesDbContext>();
builder.Services.AddDbContext<CouponsDbContext>();
builder.Services.AddDbContext<UserCouponsDbContext>();


builder.Services.AddTransient<IProductsServices, ProductsServices>();
builder.Services.AddTransient<IBrandsServices, BrandsServices>();
builder.Services.AddTransient<ICartServices, CartServices>();
builder.Services.AddTransient<ITransactions_TestServices, Transactions_TestServices>();
builder.Services.AddTransient<ICouponServices, CouponServices>();

builder.Services.AddCors(options =>
{
    options.AddPolicy("ProductsPolicy",
        builder =>
        {
            builder.WithOrigins("*").AllowAnyHeader().AllowAnyMethod();
        });
    options.AddPolicy("TransactionsPolicy",
        builder =>
        {
            builder.WithOrigins("*").AllowAnyHeader().AllowAnyMethod();
        });    


});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}
app.UseCors("ProductsPolicy");
app.UseCors("TransactionsPolicy");

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();
