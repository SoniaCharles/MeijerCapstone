import pandas as pd
import csv

# csv_file = 'purple_cow.csv'
# csv_file = 'true_goodness.csv'
# csv_file = 'fresh_from_meijer.csv'
# csv_file = 'frederiks_meijer.csv'
csv_file = 'meijers_by_meijers.csv'
df = pd.read_csv(csv_file)

df.insert(0,"Product_Index",range(1,len(df) + 1))
yes = False
item_details = {}
item_details['Category'] = []
item_details['upc'] = []

product_Categories = []
# with open('purple_cow_products.csv','r') as file1:
# with open('True_goodness_products.csv','r') as file1:
# with open ('fresh_from_meijer_products.csv','r') as file1:
# with open('frederiks_products.csv','r') as file1:
with open('meijer_products.csv','r') as file1:
    next(file1)
    meijer_file = csv.reader(file1, delimiter=',', quotechar='|')
    
    for row in meijer_file:
        item_details['Category'].append(row[0])
        item_details['upc'].append(row[1])



# with open('purple_cow.csv','r') as file2:
# with open('true_goodness.csv','r') as file2:
# with open('fresh_from_meijer.csv','r') as file2:
# with open('frederiks_meijer.csv','r') as file2:
with open('meijers_by_meijers.csv','r') as file2:
    next(file2)
    my_file = csv.reader(file2, delimiter=',', quotechar='|')
    for row in my_file:
        if row[2][-2:] != ".0":
            if row[2] in item_details['upc']:
                position = item_details['upc'].index(row[2])
                type = item_details['Category'][position]
                product_Categories.append(type)
            else:
                type = " "
                product_Categories.append(type)
        else:
            if row[2][0:-2] in item_details['upc']:
                position = item_details['upc'].index(row[2][0:-2])
                type = item_details['Category'][position]
                product_Categories.append(type)
            else:
                type = " "
                product_Categories.append(type)
        




df["Product_Category"] = product_Categories
# df.to_csv('PurpleCow.csv',index = False)
# df.to_csv('TrueGoodness.csv',index = False)
# df.to_csv('FreshFromMeijer.csv',index = False)
# df.to_csv('Frederiks.csv',index = False)
df.to_csv('Meijers.csv',index = False)