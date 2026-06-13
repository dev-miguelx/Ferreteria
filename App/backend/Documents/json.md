http://localhost:3000/api/productos
http://localhost:3000/api/categorias

CREAR UNA CATEGORIA Y ACTUALIZAR
{
    "nombre": "Electricidad"
}

INACTIVAR UNA CATEGORIA (PATCH)

{
    "estado": "INACTIVO"
}

ACTIVO
-------------------------------------------------
LA CATEGORIA NO EXISTE O ESTA INACTIVA 

{
    "nombre": "Taladro",
    "precioCompra": 50,
    "precioVenta": 75,
    "id_categoria": 999,
    "stock": 5
}
---------------------------------------------------
STOCK DEBE SER MAYOR A CERO 

{
    "nombre": "Taladro",
    "precioCompra": 50,
    "precioVenta": 75,
    "id_categoria": 2,
    "stock": -1
}
------------------------------------------------------
ESTADO DE PRODUCTO 

PATCH http://localhost:3000/api/productos/1/estado

{
    "estado": "INACTIVO"
}

---------------------------------------------------

CREAR UN USUARIO 
{
    "nombre": "root",
    "nombreCompleto": "Miguel Amaya",
    "password": "123456",
    "rol": "ADMIN"
}


ACTUALIZAR UN USUARIO
{
    "nombre": "root",
    "nombreCompleto": "Miguel Angel Amaya",
    "rol": "ADMIN"
}

ACTUALIZAR LA PASSWORS 

http://localhost:3000/api/usuarios/1/password

{
    "password": "987654"
}
123

----------------------------------------------------

Realizar venta 

POST http://localhost:3000/api/ventas

{
    "id_usuario": 1,
    "nombreCliente": "Cliente Mostrador",
    "productos": [
        {
            "id_producto": 1,
            "cantidad": 0.75
        }
    ]
}

{
    "id_usuario": 1,
    "nombreCliente": "Juan Perez",
    "productos": [
        {
            "id_producto": 1,
            "cantidad": 1
        }
    ]
}

-----------------------------------------------------------
PATCH http://localhost:3000/api/usuarios/1/estado


{
    "estado": "INACTIVO"
}

---------------------------------------------------------------

POST http://localhost:3000/api/login

{
    "nombre": "root",
    "password": "987654"
}











Todas las rutas 

GET    /api/categorias
GET    /api/categorias/:id
POST   /api/categorias
PUT    /api/categorias/:id
PATCH  /api/categorias/:id/estado

GET    /api/productos
GET    /api/productos/:id
POST   /api/productos
PUT    /api/productos/:id
PATCH  /api/productos/:id/estado

GET    /api/usuarios
GET    /api/usuarios/:id
POST   /api/usuarios
PUT    /api/usuarios/:id
PATCH  /api/usuarios/:id/password
PATCH  /api/usuarios/:id/estado

GET    /api/ventas
GET    /api/ventas/:id
POST   /api/ventas

POST   /api/auth/login