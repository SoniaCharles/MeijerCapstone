using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System;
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
                Console.WriteLine("Login attempt failed: Invalid email or password.");
                return Unauthorized(new { message = "Invalid email or password." });
            }

            Console.WriteLine($"Login successful for customer: {customer.FirstName} {customer.LastName}");

            // Fetch the nearest store based on the customer's location
            var nearestStore = await GetNearestStore(customer);

            // Log the nearest store information
            if (nearestStore != null)
            {
                Console.WriteLine($"Nearest store found: {nearestStore.Street_Name}, {nearestStore.City}, {nearestStore.State}, {nearestStore.Zip_Code}");
            }
            else
            {
                Console.WriteLine("No nearest store found for the customer.");
            }

            // Create the LoginResponse object with customer and store information
            var loginResponse = new LoginResponse
            {
                FirstName = customer.FirstName,
                CustomerID = customer.CustomerID,
                NearestStore = nearestStore != null ? new StoreInfo
                {
                    Street_Name = nearestStore.Street_Name, // Assuming Store_Address is Street_Name
                    City = nearestStore.City,
                    State = nearestStore.State,
                    Zip_Code = nearestStore.Zip_Code // Adjust if needed
                } : null // Handle if no store is found
            };

            // Return the response with both customer and store details
            return Ok(loginResponse);
        }

        // Logic to fetch the nearest store based on customer details (using latitude and longitude)
        private async Task<Store> GetNearestStore(Customer customer)
        {
            var customerLocation = new { Latitude = customer.Latitude, Longitude = customer.Longitude };

            // Fetch all stores from the database
            var allStores = await _storeContext.Stores.ToListAsync();

            // Initialize variables to track the nearest store and the shortest distance
            Store nearestStore = null;
            double shortestDistance = double.MaxValue;

            foreach (var store in allStores)
            {
                // Calculate the distance using the Haversine formula
                double distance = CalculateDistance(customerLocation.Latitude, customerLocation.Longitude, store.Latitude, store.Longitude);
                
                if (distance < shortestDistance)
                {
                    shortestDistance = distance;
                    nearestStore = store;
                }
            }

            if (nearestStore != null)
            {
                Console.WriteLine($"Nearest store found: {nearestStore.Street_Name}, {nearestStore.City}");
            }
            else
            {
                Console.WriteLine("No store found.");
            }

            return nearestStore;
        }

        // Haversine formula to calculate the distance between two points on the Earth
        private double CalculateDistance(double lat1, double lon1, double lat2, double lon2)
        {
            const double R = 6371e3; // Earth radius in meters
            double phi1 = lat1 * Math.PI / 180; // Convert degrees to radians
            double phi2 = lat2 * Math.PI / 180;
            double deltaPhi = (lat2 - lat1) * Math.PI / 180;
            double deltaLambda = (lon2 - lon1) * Math.PI / 180;

            double a = Math.Sin(deltaPhi / 2) * Math.Sin(deltaPhi / 2) +
                       Math.Cos(phi1) * Math.Cos(phi2) *
                       Math.Sin(deltaLambda / 2) * Math.Sin(deltaLambda / 2);
            double c = 2 * Math.Atan2(Math.Sqrt(a), Math.Sqrt(1 - a));

            return R * c; // Distance in meters
        }
    }
}
