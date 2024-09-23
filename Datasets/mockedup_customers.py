import pandas as pd
import random
import string

def generate_email():
    return f"{''.join(random.choices(string.ascii_lowercase + string.digits, k=8))}@{random.choice(['gmail.com', 'yahoo.com', 'outlook.com'])}"

def generate_phone_number():
    return random.randrange(10 ** 9, 10 ** 10)

def generate_first_name():
    first_names = ["John", "Jane", "Alex", "Emily", "Michael", "Sarah", "David", "Laura", "Chris", "Jessica"]
    return random.choice(first_names)

def generate_last_name():
    last_names = ["Smith", "Johnson", "Williams", "Jones", "Brown", "Davis", "Miller", "Wilson", "Moore", "Taylor"]
    return random.choice(last_names)

def generate_password(length=10):
    characters = string.ascii_letters + string.digits + string.punctuation
    return ''.join(random.choices(characters, k=length))

def generate_customer_data(num_customers):
    customer_data = []
    for customer_id in range(1, num_customers + 1):
        first_name = generate_first_name()
        last_name = generate_last_name()
        email = generate_email()
        phone1 = generate_phone_number()
        password = generate_password()
        customer_data.append([customer_id, first_name, last_name, email, phone1, password])
    return customer_data

num_customers = 500
data = generate_customer_data(num_customers)
columns = ["CustomerID", "FirstName", "LastName", "Email", "Phone1", "Password"]

df = pd.DataFrame(data, columns=columns)
df.to_csv("Customer.csv", index=False)

print("Customer data generated and saved to 'Customer.csv'")
