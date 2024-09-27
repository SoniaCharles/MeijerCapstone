CREATE TABLE [product] (
  [UPC] bigint PRIMARY KEY,
  [Description] nvarchar(50),
  [RetailPrice] money,
  [Brand] nvarchar(50),
  [BrandID] tinyint,
  [ItemImage] nvarchar(550),
  [ProductName] nvarchar(100),
  [ProductIndex] int,
  [ProductCategory] nvarchar(50)
)
GO

CREATE TABLE [Brands] (
  [BrandID] int PRIMARY KEY IDENTITY(1, 1),
  [BrandName] nvarchar(100)
)
GO

CREATE TABLE [Customer] (
  [CustomerID] bigint PRIMARY KEY,
  [FirstName] nvarchar(50),
  [LastName] nvarchar(50),
  [PasswordHash] nvarchar(250),
  [EmailToken] varchar(64),
  [PhoneToken] varchar(64),
  [AddressToken] varchar(64)
)
GO

CREATE TABLE [Customer_Email_PII] (
  [TokenID] varchar(64) PRIMARY KEY,
  [Email] nvarchar(250)
)
GO

CREATE TABLE [Customer_Phone_PII] (
  [TokenID] varchar(64) PRIMARY KEY,
  [Phone] nvarchar(20)
)
GO

CREATE TABLE [Customer_Address_PII] (
  [TokenID] varchar(64) PRIMARY KEY,
  [Address] nvarchar(250)
)
GO

CREATE TABLE [Customer_Sale_History] (
  [CustomerID] bigint,
  [TransactionID] int PRIMARY KEY,
  [SaleDateTime] datetime,
  [SaleAmount] int
)
GO

CREATE TABLE [Transactions] (
  [TransactionID] int PRIMARY KEY,
  [CustomerID] bigint,
  [TransactionDateTime] datetime,
  [TransactionAmount] int,
  [PaymentMethod] nvarchar(50),
  [Last4Digits] smallint,
  [PaymentToken] varchar(64),
  [BillingAddress] nvarchar(250),
  [TransactionStatus] nvarchar(20),
  [TransactionLog] nvarchar(500)
)
GO

CREATE TABLE [Promotions] (
  [PromoID] int PRIMARY KEY,
  [Description] nvarchar(50),
  [ProductGroupID] smallint,
  [BrandID] int,
  [AmountOff] int,
  [PercentOff] int,
  [StartDateTime] datetime,
  [EndDateTime] datetime
)
GO

CREATE TABLE [ProductGroups] (
  [ProductGroupID] int PRIMARY KEY,
  [UPC] bigint
)
GO

CREATE UNIQUE INDEX [product_index_0] ON [product] ("UPC")
GO

CREATE INDEX [product_index_1] ON [product] ("BrandID")
GO

CREATE INDEX [Customer_index_2] ON [Customer] ("EmailToken")
GO

CREATE INDEX [Customer_index_3] ON [Customer] ("PhoneToken")
GO

CREATE INDEX [Customer_index_4] ON [Customer] ("AddressToken")
GO

CREATE INDEX [Customer_Email_PII_index_5] ON [Customer_Email_PII] ("TokenID")
GO

CREATE INDEX [Customer_Phone_PII_index_6] ON [Customer_Phone_PII] ("TokenID")
GO

CREATE INDEX [Customer_Address_PII_index_7] ON [Customer_Address_PII] ("TokenID")
GO

CREATE INDEX [Customer_Sale_History_index_8] ON [Customer_Sale_History] ("CustomerID")
GO

CREATE INDEX [Customer_Sale_History_index_9] ON [Customer_Sale_History] ("SaleDateTime")
GO

CREATE INDEX [Transactions_index_10] ON [Transactions] ("CustomerID")
GO

CREATE INDEX [Transactions_index_11] ON [Transactions] ("TransactionDateTime")
GO

CREATE INDEX [Promotions_index_12] ON [Promotions] ("BrandID")
GO

CREATE INDEX [Promotions_index_13] ON [Promotions] ("StartDateTime")
GO

CREATE INDEX [Promotions_index_14] ON [Promotions] ("EndDateTime")
GO

EXEC sp_addextendedproperty
@name = N'Column_Description',
@value = 'Token for email',
@level0type = N'Schema', @level0name = 'dbo',
@level1type = N'Table',  @level1name = 'Customer',
@level2type = N'Column', @level2name = 'EmailToken';
GO

EXEC sp_addextendedproperty
@name = N'Column_Description',
@value = 'Token for phone',
@level0type = N'Schema', @level0name = 'dbo',
@level1type = N'Table',  @level1name = 'Customer',
@level2type = N'Column', @level2name = 'PhoneToken';
GO

EXEC sp_addextendedproperty
@name = N'Column_Description',
@value = 'Token for address',
@level0type = N'Schema', @level0name = 'dbo',
@level1type = N'Table',  @level1name = 'Customer',
@level2type = N'Column', @level2name = 'AddressToken';
GO

EXEC sp_addextendedproperty
@name = N'Column_Description',
@value = 'Encrypted email',
@level0type = N'Schema', @level0name = 'dbo',
@level1type = N'Table',  @level1name = 'Customer_Email_PII',
@level2type = N'Column', @level2name = 'Email';
GO

EXEC sp_addextendedproperty
@name = N'Column_Description',
@value = 'Encrypted phone',
@level0type = N'Schema', @level0name = 'dbo',
@level1type = N'Table',  @level1name = 'Customer_Phone_PII',
@level2type = N'Column', @level2name = 'Phone';
GO

EXEC sp_addextendedproperty
@name = N'Column_Description',
@value = 'Encrypted address',
@level0type = N'Schema', @level0name = 'dbo',
@level1type = N'Table',  @level1name = 'Customer_Address_PII',
@level2type = N'Column', @level2name = 'Address';
GO

EXEC sp_addextendedproperty
@name = N'Column_Description',
@value = 'Last 4 digits of the card',
@level0type = N'Schema', @level0name = 'dbo',
@level1type = N'Table',  @level1name = 'Transactions',
@level2type = N'Column', @level2name = 'Last4Digits';
GO

EXEC sp_addextendedproperty
@name = N'Column_Description',
@value = 'Tokenized payment reference from the payment gateway',
@level0type = N'Schema', @level0name = 'dbo',
@level1type = N'Table',  @level1name = 'Transactions',
@level2type = N'Column', @level2name = 'PaymentToken';
GO

EXEC sp_addextendedproperty
@name = N'Column_Description',
@value = 'Billing address (encrypted)',
@level0type = N'Schema', @level0name = 'dbo',
@level1type = N'Table',  @level1name = 'Transactions',
@level2type = N'Column', @level2name = 'BillingAddress';
GO

EXEC sp_addextendedproperty
@name = N'Column_Description',
@value = 'Fixed amount discount',
@level0type = N'Schema', @level0name = 'dbo',
@level1type = N'Table',  @level1name = 'Promotions',
@level2type = N'Column', @level2name = 'AmountOff';
GO

EXEC sp_addextendedproperty
@name = N'Column_Description',
@value = 'Percentage-based discount',
@level0type = N'Schema', @level0name = 'dbo',
@level1type = N'Table',  @level1name = 'Promotions',
@level2type = N'Column', @level2name = 'PercentOff';
GO

ALTER TABLE [product] ADD FOREIGN KEY ([BrandID]) REFERENCES [Brands] ([BrandID])
GO

ALTER TABLE [Customer_Sale_History] ADD FOREIGN KEY ([CustomerID]) REFERENCES [Customer] ([CustomerID])
GO

ALTER TABLE [Transactions] ADD FOREIGN KEY ([CustomerID]) REFERENCES [Customer] ([CustomerID])
GO

ALTER TABLE [Promotions] ADD FOREIGN KEY ([ProductGroupID]) REFERENCES [ProductGroups] ([ProductGroupID])
GO

ALTER TABLE [Promotions] ADD FOREIGN KEY ([BrandID]) REFERENCES [Brands] ([BrandID])
GO

ALTER TABLE [ProductGroups] ADD FOREIGN KEY ([UPC]) REFERENCES [product] ([UPC])
GO

ALTER TABLE [Customer_Sale_History] ADD FOREIGN KEY ([TransactionID]) REFERENCES [Transactions] ([TransactionID])
GO

ALTER TABLE [Customer] ADD FOREIGN KEY ([EmailToken]) REFERENCES [Customer_Email_PII] ([TokenID])
GO

ALTER TABLE [Customer] ADD FOREIGN KEY ([PhoneToken]) REFERENCES [Customer_Phone_PII] ([TokenID])
GO

ALTER TABLE [Customer] ADD FOREIGN KEY ([AddressToken]) REFERENCES [Customer_Address_PII] ([TokenID])
GO
