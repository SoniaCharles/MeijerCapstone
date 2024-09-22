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

# Basic url for the product detail page. 
meijer_url = 'https://www.meijer.com/shopping/product/'

options = webdriver.ChromeOptions() 
driver = uc.Chrome(options=options)
driver.set_page_load_timeout(120)

file = 'meijer_product_list.csv'
df = pd.read_csv(file)

    
with open('meijer_product_list.csv', 'r') as csvfile:
    next(csvfile)
    meijer_file = csv.reader(csvfile, delimiter=',', quotechar='|')
    i = 1
    meijer_image_urls = []
    meijer_product_descriptions = []
    for row in meijer_file:
        
        if i % 100 == 0:
            driver.quit()
            driver = uc.Chrome()
        
        if i > len(df):
            break

        item_url = 'https://www.meijer.com/shopping/product/'
        item_url += row[1].replace('/', '-').replace(' ', '-').lower() + '/' + row[2] + '.html'
    
        try:
            driver.get(item_url)
        except Exception as e:
            time.sleep(2)
           
        try:
            WebDriverWait(driver, 3).until(EC.presence_of_element_located((By.XPATH, '//*[@id="main-content"]/div[2]/div[1]/div[1]/div[1]/div/div[1]/div/div/div/button[2]/img')))
            item_img = driver.find_element(By.XPATH, '//*[@id="main-content"]/div[2]/div[1]/div[1]/div[1]/div/div[1]/div/div/div/button[2]/img')
            item_description = driver.find_element(By.XPATH, '/html/body/div[1]/div[2]/div/div[1]/div[2]/main/div[2]/div[1]/div[1]/div[1]/div/div[3]/div[1]/div[2]/section')
            item_img_url = item_img.get_attribute('src')
            item_desc = item_description.text
            meijer_image_urls.append(item_img_url)
            meijer_product_descriptions.append(item_desc)
            print(i)
            print(item_img_url)
            print(item_desc)
        except Exception as e:
            meijer_image_urls.append(" ")
            meijer_product_descriptions.append(" ")
            print(" ")
        i += 1

    if len(meijer_image_urls) == len(df):
        df['Product Description'] = meijer_product_descriptions
        df['Image_URL'] = meijer_image_urls
        

    df.to_csv('Meijer_products_list_with_urls.csv',index = False)

