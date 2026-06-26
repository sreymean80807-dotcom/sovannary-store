import app from './app';
import sequelize from './app';

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Database connection: ${sequelize.options.dialect}://${sequelize.config.host}:${sequelize.config.port}/${sequelize.config.database}`);
});
