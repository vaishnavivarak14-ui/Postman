const express = require( 'express' );

const router = express.Router();

const {
    createUser,
    getUsers,
    getUserById,
    updateUser,
    deleteUser,
} = require( "../controllers/user.controllers" );

router.post( "/", createUser );

router.get( "/", getUsers );

router.get( "/:id", getUserById );

router.put( "/:id", updateUser );

router.get( "/", deleteUser );

module.exports = router;