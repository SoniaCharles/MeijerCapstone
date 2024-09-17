import undetected_chromedriver as uc
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.wait import WebDriverWait
from selenium.webdriver.support import expected_conditions as ec
import csv
import time
import os

chrome_options = uc.ChromeOptions()

# chrome_options = Options()
# chrome_options.add_argument("--headless")  # Ensure GUI is off
chrome_options.add_argument("--no-sandbox")
# chrome_options.add_argument("--disable-dev-shm-usage")



def add_desc_and_img_url_to_csv(beginning, final, number_of_items):
    # store data from website and beginning file
    product_info = []


    #open csv file as read only
    with open(final, 'r') as csvfile:
        # if os.path.getsize('meijer_updated_item_list.csv') != 0:
        #     # skip first line of csv file
        #     next(csvfile)

        # reader object for reading csv file
        meijer_file = csv.reader(csvfile, delimiter=',', quotechar='|')
        
        # loop through meijer file row by row
        for row in meijer_file:
            product_info.append({'Brand' : row[0], 'Item' : row[1], 'UPC' : row[2], 'Retail Price' : row[3], 'Description' : row[4], 'Img_URL' : row[5]})
    # undetected_chromedriver  
    driver = uc.Chrome(options=chrome_options)

    # open csv file as read only
    with open(beginning, 'r') as csvfile:
        # skip first line of csv file
        next(csvfile)
    
        # index for number of lines skipped
        j = 0

        # used to skip a certain number of lines in csv
        # while j <  len(product_info):
        #     next(csvfile)
        #     j += 1
        # print('skipped ', len(product_info), ' lines of beginning file.')        

        # reader object for reading csv file
        meijer_file = csv.reader(csvfile, delimiter=',', quotechar='|')

        i = 0
        
        # loop through meijer file row by row
        for row in meijer_file:
            # break loop for small testing
            if i == number_of_items:
                break
            if i % 100 == 0:
                driver.quit()
                driver = uc.Chrome()
                print('quitting')
            # keep items indexed
            i += 1
            # beginning of all product urls
            item_url = 'https://www.meijer.com/shopping/product/'
            # check if we aren't in a blank section of the document
            if len(row[1]) < 2:
                product_info.append({'Brand' : row[0], 'Item' : row[1], 'UPC' : row[2], 'Retail Price' : row[3], 'Description' : "Not Found", 'Img_URL' : "Not Found"})
                continue
            # make the product name lowercase because that is how it is in the urls
            for letter in row[1].lower():
                # change spaces/periods/apostrophes/backslashes to hyphens for url
                if letter == ' ' or letter == '.' or letter == '\'' or letter == '/':
                    item_url += '-'
                # else add letter/number to url
                else:
                    item_url += letter
            # add upc code to url
            item_url += '/' + row[2] + '.html'
            # just so we know what item we're looking for if program crashes
            print("i: ", 1 + len(product_info), "Looking for: ", row[1])

            # go to url
            driver.get(item_url)


            # used to check if product url exists
            try:
                # used to make sure items get loaded
                elem = WebDriverWait(driver, 6).until(ec.element_to_be_clickable((By.XPATH, "//*[@id=\"main-content\"]/div[2]/div[1]/div[1]/div[1]/div/div[1]/div/div/div/button[2]/img")))
                # finds product image
                item_img = driver.find_element(By.XPATH, '//*[@id="main-content"]/div[2]/div[1]/div[1]/div[1]/div/div[1]/div/div/div/button[2]/img')
                # finds item description
                item_desc_elem = driver.find_element(By.XPATH, '/html/body/div[1]/div[2]/div/div[1]/div[2]/main/div[2]/div[1]/div[1]/div[1]/div/div[3]/div[1]/div[2]/section')
                # convert element into text
                item_desc = item_desc_elem.text
                # grab source from html tag
                item_img_url = item_img.get_attribute('src')
                # prints img_url and item description to console
                print(1 + len(product_info), ' ', row[1], ': ', 'desc: ', item_desc, 'img url: ', item_img_url)
                product_info.append({'Brand' : row[0], 'Item' : row[1], 'UPC' : row[2], 'Retail Price' : row[3], 'Description' : item_desc, 'Img_URL' : item_img_url})
            # if error occurs keep looking
            except:
                product_info.append({'Brand' : row[0], 'Item' : row[1], 'UPC' : row[2], 'Retail Price' : row[3], 'Description' : "Not Found", 'Img_URL' : "Not Found"})
                continue

    # Write the updated data to a new CSV file
    with open(final, mode='w', newline='') as file:
        fieldnames = ['Brand', 'Item', 'UPC', 'Retail Price', 'Description', "Img_URL" ]

        
        writer = csv.DictWriter(file, fieldnames=fieldnames)
        
        # Write the header
        writer.writeheader()
        
        # Write the updated rows
        writer.writerows(product_info)

add_desc_and_img_url_to_csv('meijer_item_list.csv', 'meijer_updated_item_list_2.csv', 1300)        


# # keep track of item's index in spreadsheet
# i = 30

# # store data from website
# product_info = []

# #open csv file as read only
# with open('meijer_updated_item_list.csv', 'r') as csvfile:
#     if os.path.getsize('meijer_updated_item_list.csv') != 0:
#         # skip first line of csv file
#         next(csvfile)

#     # reader object for reading csv file
#     meijer_file = csv.reader(csvfile, delimiter=',', quotechar='|')
        
#     # loop through meijer file row by row
#     for row in meijer_file:
#         product_info.append({'Brand' : row[0], 'Item' : row[1], 'UPC' : row[2], 'Retail Price' : row[3], 'Description' : row[4], 'Img_URL' : row[5]})

# # undetected_chromedriver  
# driver = uc.Chrome(options=chrome_options)

# #open csv file as read only
# with open('meijer_item_list.csv', 'r') as csvfile:
#     # skip first line of csv file
#     next(csvfile)
    
#     # index for number of lines skipped
#     j = 0

#     # used to skip a certain number of lines in csv
#     while j <  len(product_info):
#         next(csvfile)
#         print('skipped line')
#         j += 1    

#     # reader object for reading csv file
#     meijer_file = csv.reader(csvfile, delimiter=',', quotechar='|')
        
#     # loop through meijer file row by row
#     for row in meijer_file:
#         # break loop for small testing
#         if i == 130:
#             break
#         # keep items indexed
#         i += 1
#         # beginning of all product urls
#         item_url = 'https://www.meijer.com/shopping/product/'
#         # check if we aren't in a blank section of the document
#         if len(row[1]) < 2:
#             product_info.append({'Brand' : row[0], 'Item' : row[1], 'UPC' : row[2], 'Retail Price' : row[3], 'Description' : "Not Found", 'Img_URL' : "Not Found"})
#             continue
#         # make the product name lowercase because that is how it is in the urls
#         for letter in row[1].lower():
#             # change spaces/periods/apostrophes/backslashes to hyphens for url
#             if letter == ' ' or letter == '.' or letter == '\'' or letter == '/':
#                 item_url += '-'
#             # else add letter/number to url
#             else:
#                 item_url += letter
#         # add upc code to url
#         item_url += '/' + row[2] + '.html'
#         # just so we know what item we're looking for if program crashes
#         print("i: ", i, "Looking for: ", row[1])

#         # go to url
#         driver.get(item_url)


#         # used to check if product url exists
#         try:
#             # used to make sure items get loaded
#             elem = WebDriverWait(driver, 8).until(ec.element_to_be_clickable((By.XPATH, "//*[@id=\"main-content\"]/div[2]/div[1]/div[1]/div[1]/div/div[1]/div/div/div/button[2]/img")))
#             # finds product image
#             item_img = driver.find_element(By.XPATH, '//*[@id="main-content"]/div[2]/div[1]/div[1]/div[1]/div/div[1]/div/div/div/button[2]/img')
#             # finds item description
#             item_desc_elem = driver.find_element(By.XPATH, '/html/body/div[1]/div[2]/div/div[1]/div[2]/main/div[2]/div[1]/div[1]/div[1]/div/div[3]/div[1]/div[2]/section')
#             # convert element into text
#             item_desc = item_desc_elem.text
#             # grab source from html tag
#             item_img_url = item_img.get_attribute('src')
#             # prints img_url and item description to console
#             print(i, ' ', row[1], ': ', 'desc: ', item_desc, 'img url: ', item_img_url)
#             product_info.append({'Brand' : row[0], 'Item' : row[1], 'UPC' : row[2], 'Retail Price' : row[3], 'Description' : item_desc, 'Img_URL' : item_img_url})
#         # if error occurs keep looking
#         except:
#             product_info.append({'Brand' : row[0], 'Item' : row[1], 'UPC' : row[2], 'Retail Price' : row[3], 'Description' : "Not Found", 'Img_URL' : "Not Found"})
#             continue

# # Write the updated data to a new CSV file
# with open('meijer_updated_item_list.csv', mode='w', newline='') as file:
#     fieldnames = ['Brand', 'Item', 'UPC', 'Retail Price', 'Description', "Img_URL" ]

#     # index for beginning to write into file at certain point
#     q = 0

    
#     writer = csv.DictWriter(file, fieldnames=fieldnames)
    
#     # Write the header
#     writer.writeheader()
    
#     # Write the updated rows
#     writer.writerows(product_info)      
            
    

