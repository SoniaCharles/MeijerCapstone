using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System;
using System.Linq;
using System.Threading.Tasks;
using System.Security.Cryptography;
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

    // Check if the customer exists
    if (customer == null)
    {
        Console.WriteLine("Login attempt failed: Invalid email or password.");
        return Unauthorized(new { message = "Invalid email or password." });
    }

    // Check if the stored password is hashed or plaintext
    bool isPasswordValid = false;

    if (customer.Password.Length > 32) // Assuming hashed passwords are longer
    {
        // If the password is already hashed, verify it
        isPasswordValid = VerifyPassword(loginRequest.Password, customer.Password);
    }
    else
    {
        // If the password is plaintext, compare directly
        isPasswordValid = customer.Password == loginRequest.Password;

        // If valid, hash and update the plaintext password
        if (isPasswordValid)
        {
            customer.Password = HashPassword(loginRequest.Password);
            _customerContext.Customers.Update(customer);
            await _customerContext.SaveChangesAsync();
        }
    }

    if (!isPasswordValid)
    {
        Console.WriteLine("Login attempt failed: Invalid email or password.");
        return Unauthorized(new { message = "Invalid email or password." });
    }

    Console.WriteLine($"Login successful for customer: {customer.FirstName} {customer.LastName}");

    // Fetch the nearest store based on the customer's location
    var nearestStore = await GetNearestStore(customer);

    // Create the LoginResponse object with customer and store information
    var loginResponse = new LoginResponse
    {
        FirstName = customer.FirstName,
        CustomerID = customer.CustomerID,
        NearestStore = nearestStore != null ? new StoreInfo
        {
            Street_Name = nearestStore.Street_Name,
            City = nearestStore.City,
            State = nearestStore.State,
            Zip_Code = nearestStore.Zip_Code
        } : null
    };

    return Ok(loginResponse);
}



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


private bool VerifyPassword(string enteredPassword, string storedHash)
{
    // Extract the stored hash and salt
    byte[] hashBytes = Convert.FromBase64String(storedHash);
    byte[] salt = new byte[16];
    Array.Copy(hashBytes, 0, salt, 0, 16);

    // Generate the hash for the entered password using the same salt
    using (var pbkdf2 = new Rfc2898DeriveBytes(enteredPassword, salt, 10000, HashAlgorithmName.SHA256))
    {
        byte[] enteredHash = pbkdf2.GetBytes(32);

        // Compare the generated hash with the stored hash
        for (int i = 0; i < 32; i++)
        {
            if (hashBytes[16 + i] != enteredHash[i])
            {
                return false; // Mismatch
            }
        }
    }

    return true; // Match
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
