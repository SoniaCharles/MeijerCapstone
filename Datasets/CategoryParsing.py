import undetected_chromedriver as uc
import undetected_chromedriver as uc
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.wait import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.common.exceptions import WebDriverException
import pandas as pd
import csv
import time
import random


options = webdriver.ChromeOptions() 
driver = uc.Chrome(options=options)
driver = webdriver.Chrome(options = options)

csv_file = 'purple_cow_products.csv'

data = [['Category','Product_link']]



# driver.get("'https://www.meijer.com/shopping/c/collections/purple-cow.html?icid=Breadcrumb:OurBrands:PurpleCow'")

# driver.get('https://www.meijer.com/shopping/c/collections/true-goodness.html?icid=Flyout:OurBrands:TrueGoodness')

# driver.get('https://www.meijer.com/shopping/c/collections/fresh-from-meijer.html?icid=Flyout:OurBrands:FreshFromMeijer')

# driver.get('https://www.meijer.com/shopping/c/collections/meijer-brand.html?icid=Flyout:OurBrands:MeijerBrand')

# driver.get('https://www.meijer.com/shopping/c/collections/frederiks-by-meijer.html?icid=Flyout:OurBrands:Frederiks')

driver.get('https://www.meijer.com/shopping/c/collections/meijer-brand.html?icid=LP:OurBrands:VW:MeijerBrand')
print("Done")
category_urls = []

Categories_inactive = driver.find_elements(By.XPATH,'//div[@class="slick-track"]//div[@class="slick-slide"]')
Category_current = driver.find_elements(By.XPATH,'//div[@class="slick-track"]//div[@class="slick-slide slick-active slick-current"]')
Categories_active = driver.find_elements(By.XPATH,'//div[@class="slick-track"]//div[@class="slick-slide slick-active"]')

i = 1
for x in Categories_inactive:
    link = x.find_element(By.XPATH, './/a')
    category_url = link.get_attribute('href')
    category_urls.append(category_url)


for x in Category_current:
    link = x.find_element(By.XPATH, './/a')
    category_url = link.get_attribute('href')
    category_urls.append(category_url)

for x in Categories_active:
    link = x.find_element(By.XPATH, './/a')
    category_url = link.get_attribute('href')
    category_urls.append(category_url)

for url in category_urls:
    if url[-4:] != "html":
        x = url.rfind(':') + 1
        category = url[x:]
    else:
        category = url.split('-')[-1].split('.')[0]

    
    driver.get(url)
    print("In page", category)

    time.sleep(10)
    while True:
        try:
            load = driver.find_element(By.XPATH, '//*[@id="main-content"]/div[4]/div[1]/div[2]/div[1]/div[2]/div[2]/div[2]')
            load.click()
            time.sleep(2)
        except Exception as e:
            break

    products = driver.find_elements(By.XPATH,'//div[@class="product-grid row"]//div[@class="product-grid__product col-xssm-6 col-lg-4 col-xl-3"]')
    for x in products:
        title = x.find_element(By.XPATH,'.//a')
        product_link = title.get_attribute('id')
        data.append([category, product_link])
        i += 1


# with open('purple_cow_products.csv','w') as file:
# with open('True_goodness_products.csv','w') as file:
# with open ('fresh_from_meijer_products.csv','w') as file:
# with open ('frederiks_products.csv','w') as file:
with open('meijer_products.csv','w') as file:
    writer = csv.writer(file)
    writer.writerows(data)

 

driver.quit()
