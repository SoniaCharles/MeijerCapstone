using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Net.Http;
using System.Text.Json;
using System.Threading.Tasks;
using Customers.DB; 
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
        Password = createAccountRequest.Password, // Store the plain text password for now (avoid in production)

        // Map the new address fields
        Street_Name = createAccountRequest.Street_Name,
        City = createAccountRequest.City,
        Zip_Code = createAccountRequest.Zip_Code,
        State = createAccountRequest.State,
        
        // Set coordinates
        Latitude = coordinates.Latitude,
        Longitude = coordinates.Longitude
    };

    // Add the new user to the database
    _context.Customers.Add(newUser);
    await _context.SaveChangesAsync();

    return CreatedAtAction(nameof(CreateAccount), new { id = newUser.CustomerID }, newUser);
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
