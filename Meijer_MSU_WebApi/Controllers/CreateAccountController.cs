using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Net.Http;
using System.Text.Json;
using System.Threading.Tasks;
using Customers.DB;
using System.Security.Cryptography;
using System.Text; 
using Meijer_MSU_WebApi.Models;

namespace Meijer_MSU_WebApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CreateAccountController : ControllerBase
    {
        private readonly CustomersDbContext _context;
        private readonly HttpClient _httpClient;

        public CreateAccountController(CustomersDbContext context, HttpClient httpClient)
        {
            _context = context;
            _httpClient = httpClient;
        }

        [HttpPost]
        [HttpPost]
[HttpPost]
public async Task<IActionResult> CreateAccount([FromBody] CreateAccountRequest createAccountRequest)
{
    // Validate the incoming request
    if (!ModelState.IsValid)
    {
        return BadRequest(ModelState);
    }

    // Check if the email is already in use
    var existingUser = await _context.Customers
        .FirstOrDefaultAsync(c => c.Email == createAccountRequest.Email);

    if (existingUser != null)
    {
        return Conflict("Email is already in use.");
    }

    // Hash the password
    var hashedPassword = HashPassword(createAccountRequest.Password);

    // Fetch latitude and longitude
    var address = $"{createAccountRequest.Street_Name}, {createAccountRequest.City}, {createAccountRequest.State} {createAccountRequest.Zip_Code}";
    var coordinates = await GetCoordinatesAsync(address);

    // Create a new user instance
    var newUser = new Customer
    {
        CustomerID = (byte)(_context.Customers.Count() + 1),
        FirstName = createAccountRequest.FirstName,
        LastName = createAccountRequest.LastName,
        Birthdate = createAccountRequest.Birthdate,
        Email = createAccountRequest.Email,
        Phone1 = createAccountRequest.Phone1,
        Password = hashedPassword, // Save hashed password

        Street_Name = createAccountRequest.Street_Name,
        City = createAccountRequest.City,
        Zip_Code = createAccountRequest.Zip_Code,
        State = createAccountRequest.State,
        
        Latitude = coordinates.Latitude,
        Longitude = coordinates.Longitude
    };

    // Add the new user to the database
    _context.Customers.Add(newUser);
    await _context.SaveChangesAsync();

    return CreatedAtAction(nameof(CreateAccount), new { id = newUser.CustomerID }, newUser);
}

// Helper method for hashing passwords
private string HashPassword(string password)
{
    using (var rng = new RNGCryptoServiceProvider())
    {
        // Generate a random salt
        byte[] salt = new byte[16];
        rng.GetBytes(salt);

        // Derive the hash
        using (var pbkdf2 = new Rfc2898DeriveBytes(password, salt, 10000, HashAlgorithmName.SHA256))
        {
            byte[] hash = pbkdf2.GetBytes(32);

            // Combine salt and hash for storage
            byte[] hashBytes = new byte[48];
            Array.Copy(salt, 0, hashBytes, 0, 16);
            Array.Copy(hash, 0, hashBytes, 16, 32);

            return Convert.ToBase64String(hashBytes);
        }
    }
}



private async Task<(double Latitude, double Longitude)> GetCoordinatesAsync(string address)
{
    var subscriptionKey = "FXqDpqz6G3TgMuThoHi618oYff6YN6xLleGEBxJZq4GaZjkEx630JQQJ99AKACYeBjFkClGHAAAgAZMP4Kag"; 
    var requestUri = $"https://atlas.microsoft.com/search/address/json?api-version=1.0&query={Uri.EscapeDataString(address)}&subscription-key={subscriptionKey}";

    var response = await _httpClient.GetAsync(requestUri);
    if (response.IsSuccessStatusCode)
    {
        var json = await response.Content.ReadAsStringAsync();
        var jsonDocument = JsonDocument.Parse(json);
        var results = jsonDocument.RootElement.GetProperty("results");

        if (results.GetArrayLength() > 0)
        {
            var position = results[0].GetProperty("position");
            return (position.GetProperty("lat").GetDouble(), position.GetProperty("lon").GetDouble());
        }
    }

    throw new Exception("Could not retrieve coordinates for the given address.");
}

    }

    public class GeocodeResponse
    {
        public GeocodeResult[] Results { get; set; }
        public string Status { get; set; }
    }

    public class GeocodeResult
    {
        public Geometry Geometry { get; set; }
    }

    public class Geometry
    {
        public Location Location { get; set; }
    }

    public class Location
    {
        public double Latitude { get; set; }
        public double Longitude { get; set; }
    }
}
