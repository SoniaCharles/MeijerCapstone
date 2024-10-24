using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Linq;
using System.Threading.Tasks;
using Customers.DB;
using Stores.DB; // Ensure correct namespace for StoresDbContext
using Meijer_MSU_WebApi.Models;

namespace Meijer_MSU_WebApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class LoginController : ControllerBase
    {
        private readonly CustomersDbContext _customerContext; // Database context for customers
        private readonly StoresDbContext _storeContext; // Database context for stores

        public LoginController(CustomersDbContext customerContext, StoresDbContext storeContext)
        {
            _customerContext = customerContext;
            _storeContext = storeContext;
        }

        [HttpPost]
        public async Task<IActionResult> Login([FromBody] LoginRequest loginRequest)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            // Fetch the customer based on email
            var customer = await _customerContext.Customers
                .FirstOrDefaultAsync(c => c.Email == loginRequest.Email);

            // Check if the customer exists and verify the password
            if (customer == null || customer.Password != loginRequest.Password)
            {
                return Unauthorized(new { message = "Invalid email or password." });
            }

            // Fetch the nearest store based on the customer's address (or Zip Code in this case)
            var nearestStore = await GetNearestStore(customer);

            // Create the LoginResponse object with customer and store information
            var loginResponse = new LoginResponse
            {
                FirstName = customer.FirstName,
                CustomerID = customer.CustomerID,
                NearestStore = nearestStore != null ? new StoreInfo
                {
                    Store_Address = nearestStore.Store_Address,
                    CITY = nearestStore.CITY,
                    STATE = nearestStore.STATE,
                    ZIPCODE = nearestStore.ZIPCODE
                } : null // Handle if no store is found
            };

            // Return the response with both customer and store details
            return Ok(loginResponse);
        }

        // Logic to fetch the nearest store based on customer details (simplified here by ZIP code)
[HttpGet("/{customer}")]
        private async Task<Store> GetNearestStore(Customer customer)
{
    Console.WriteLine(customer);
    var customerZip = customer.Zip_Code;
    var nearestStore = await _storeContext.Stores
        .Where(s => s.ZIPCODE == customerZip)
        .FirstOrDefaultAsync();

    if (nearestStore == null)
    {
        Console.WriteLine($"No store found for ZIP code: {customerZip}");
    }
    else
    {
        Console.WriteLine($"Store found: {nearestStore.Store_Address}, {nearestStore.CITY}");
    }

    return nearestStore;
}

    }
}
