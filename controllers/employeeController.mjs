

// 1) Fetching the employee page
export const employeePage = async (req, res) => {
  res.render('employees', {
    title: 'Employee Management System',
    message: 'Welcome to Employee Management System'
  });
}



// 2) Create a new employee
export const createEmployee = async (req, res) => {

};




