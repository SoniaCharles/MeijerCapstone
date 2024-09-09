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

meijer_url = 'https://www.meijer.com/shopping/product/'

options = webdriver.ChromeOptions() 
# options.add_argument("--headless")
driver = uc.Chrome(options=options)
driver.set_page_load_timeout(120)

retries = 0
max_retries = 3
csvfile = 'meijer_product_list.csv'
df = pd.read_csv(csvfile)


with open('meijer_product_list.csv', 'r') as csvfile:
    next(csvfile)
    meijer_file = csv.reader(csvfile, delimiter=',', quotechar='|')
    i = 1

    meijer_image_urls = []
    for row in meijer_file:
        
        if i % 100 == 0:
            driver.quit()
            driver = uc.Chrome(options=options)

        item_url = 'https://www.meijer.com/shopping/product/'
        for letter in row[1].lower():
            if letter == ' ':
                item_url += '-'
            else:
                item_url += letter
        item_url += '/' + row[2] + '.html'
        
       
        # driver.set_page_load_timeout(120)
        try:
            driver.get(item_url)
        except Exception as e:
            time.sleep(2)
           

        time.sleep(random.uniform(3,10))
        # while retries < max_retries:
        try:
            WebDriverWait(driver, 20).until(EC.presence_of_element_located((By.XPATH, '//*[@id="main-content"]/div[2]/div[1]/div[1]/div[1]/div/div[1]/div/div/div/button[2]/img')))
            item_img = driver.find_element(By.XPATH, '//*[@id="main-content"]/div[2]/div[1]/div[1]/div[1]/div/div[1]/div/div/div/button[2]/img')
            item_img_url = item_img.get_attribute('src')
            meijer_image_urls.append(item_img_url)
            print(item_img_url)
            # break
        except Exception as e:
            meijer_image_urls.append(" ")
            print(" ")
            # retries += 1
        i += 1

    if len(meijer_image_urls) == len(df):
        df['Image_URL'] = meijer_image_urls

        # else:
        #     print("error")

    df.to_csv('Meijer_products_list_with_urls.csv',index = False)
        # print("New system URL is ")
        


                
       
# driver.close()          


