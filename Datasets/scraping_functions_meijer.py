import undetected_chromedriver as uc
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.wait import WebDriverWait
from selenium.webdriver.support import expected_conditions as ec
import csv
import time

def ClickButton(driver, xpath):

    elem = WebDriverWait(driver, 5).until(ec.element_to_be_clickable((By.XPATH, xpath)))
    button = driver.find_element(By.XPATH, xpath)
    button.click()

# Scroll down the page
def ScrollDown(driver, scroll_pause_time):
    # Get the height of the page
    last_height = driver.execute_script("return document.body.scrollHeight")

    while True:
        # Scroll down to the bottom
        driver.execute_script("window.scrollTo(0, document.body.scrollHeight);")
        
        # Wait for new content to load
        time.sleep(scroll_pause_time)

        # Calculate new scroll height and compare with last height
        new_height = driver.execute_script("return document.body.scrollHeight")
        if new_height == last_height:
            break
        last_height = new_height

def FindItemsCategories(driver, initial, final, number_of_items):

    # used to store data we are harvesting 
    dict_of_data =  {}

    # click on menu button in top left on most meijer pages, when screen is large enough
    ClickButton(driver, "//*[@id=\"js-header\"]/header/div/nav/ul/li[1]/button")
    #to help not overload website, might be able to get rid of
    time.sleep(1)

    #click ourbrands tab on main nav bar
    ClickButton(driver, "//*[@id=\"department-flyout\"]/ul/li[16]/button")
    # select shop all link for meijer brand
    ClickButton(driver, "/html/body/div[7]/div/div[1]/div/div/div[2]/div[1]/ul/li[1]/a")
    #select first category button on brand home screen
    ClickButton(driver, "//*[@id=\"main-content\"]/div[3]/div[1]/div[5]/div[1]/div/div/div/div/div[1]/div/section/a")

    category = driver.find_element(By.XPATH, '//*[@id="main-content"]/div[2]/div[1]/nav/ol/li[4]/span').text
    item_count = ""
    time.sleep(1)
    for char in driver.find_element(By.CLASS_NAME, "item-count").text:
        if char.isdigit():
            item_count += char

    print(int(item_count))
    load_pg_clcks = int(item_count) / 35

    while load_pg_clcks > 1:
        load_pg_clcks -= 1
        try:
            ClickButton(driver, "//*[@id=\"main-content\"]/div[4]/div[1]/div[2]/div[1]/div[2]/div[2]/div[2]/button")
        except:
            break
        time.sleep(2)         

    product_tags = driver.find_elements(By.CLASS_NAME, "product-tile--line-clamp-text")

    i = 0

    # loops through the products and checks if they have certain categories associated with them
    for product in product_tags:
        #add them if not
        if product.text not in dict_of_data:
            dict_of_data[product.text] = [category]
        else:    
            exist = any(category in value for value in dict_of_data.values())
            if exist == False:
                #add them if not
                dict_of_data[product.text].append(category)
        i += 1
    print("does ", int(item_count), "=", i, "?: ", int(item_count) == i)
             