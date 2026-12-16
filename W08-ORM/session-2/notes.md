# Creation methods in DB

### 1- build + save

`const user = User.build(req.body);`
`await user.save();`

### 2- instance + save

`const user = new User(req.body);`
`await user.save();`

### 3- create

`const user = await User.create(req.body);`

### 4- bulkCreate => more than 1 user

`const users = await User.bulkCreate([
{
email: "ss.tEst1@example.com",
userName: "ss123",
password: "12345678s",
birthDate: "2003-10-01",
gender: "female",
},
{
email: "fff.tEst1@example.com",
userName: "fff123",
password: "12345678s",
birthDate: "2003-10-01",
gender: "female",
},
]);`

### 5- upsert => update or create returns [user, created ], if created = true -> create, else -> updated

`const [user, created] = await User.upsert(req.body);`

# ---------------------------------------#

# finders methods

### 1- findAll => returns all matched users

`    const users = await User.findAll();`

### 2- findByPk => returns matched Pk

`    const user = await User.findByPk(7);`

### 3- findOne => find first one matches

`    const user = await User.findOne({ where: { userName: "salah123" } });`

### 4- findOrCreate => find if matched, else it creates the default

`    const [user, created] = await User.findOrCreate({
      where: { userName: "test" },
      defaults: {
        email: "test@gmail.com",
        password: "12345",
        userName: "test",
      },
    });`

### 5- findAndCountAll

`    const { count, rows } = await User.findAndCountAll({
      where: { userName: "aya123" },
      offset: 1,
      limit: 1,
    });`
