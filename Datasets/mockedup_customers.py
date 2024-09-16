import pandas as pd
import random
import string


def generate_email():
    return f"{''.join(random.choices(string.ascii_lowercase + string.digits, k=8))}@{random.choice(['gmail.com', 'yahoo.com', 'outlook.com'])}"


def generate_phone_number():
    return random.randrange(10 ** 9, 10 ** 10)


def generate_customer_data(num_customers):
    customer_data = []
    for customer_id in range(1, num_customers + 1):
        email = generate_email()
        phone1 = generate_phone_number()
        customer_data.append([customer_id, email, phone1])
    return customer_data


num_customers = 500
data = generate_customer_data(num_customers)
columns = ["CustomerID", "Email", "Phone1"]

df = pd.DataFrame(data, columns=columns)
df.to_csv("Customer.csv", index=False)
