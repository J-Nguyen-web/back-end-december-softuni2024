import { Router } from 'express'
import { isLogged } from '../middlewere/guards.js';
import { getErrorMessage } from '../util/errorsUtil.js';
import volcanoService from '../services/volcanoService.js';
import Volcano from '../models/Volcano.js';

const volcanoController = Router();

// -------- ALL --------
volcanoController.get('/catalog', async (req, res) => {
    const allVolcanoes = await volcanoService.getAll();
    res.render('volcano/catalog', { allVolcanoes });
});

// -------- SEARCH --------
volcanoController.get('/search', async (req, res) => {
    const allVolcanoes = await volcanoService.getAll();
    res.render('volcano/search', { allVolcanoes });
})

volcanoController.post('/search', async (req, res) => {
    const searchData = req.body;
    console.log(searchData)
    const allVolcanoes = await volcanoService.getAll(searchData);
    res.render('volcano/search', { allVolcanoes });
})

// -------- CREATE --------
volcanoController.get('/create', isLogged, (req, res) => {
    res.render('volcano/create');
})
volcanoController.post('/create', isLogged, async (req, res) => {
    const volcanoData = req.body;
    const ownerId = req.user.id

    try {
        await volcanoService.create(volcanoData, ownerId)
        res.redirect('/volcano/catalog');
    } catch (error) {
        res.render('volcano/create', { error: getErrorMessage(error), volcano: volcanoData })
    }
});

// -------- DETAILS --------
volcanoController.get('/details/:id', async (req, res) => {
        const volcanoId = req.params.id;
    try {        
        const volcano = await volcanoService.getById(volcanoId);
        // const isOwner = volcano.owner._id.toString() === req.user.id ;
        const isOwner = volcano.owner._id.equals(req.user?.id)

        const isVoted = volcano.voteList?.includes(req.user?.id);
        res.render('volcano/details', {volcano: volcano, volcanoId, isOwner, isVoted })
    } catch (error) {
        res.render('volcano/details', { error: getErrorMessage(error) })
    }
});

// -------- EDIT --------
volcanoController.get('/edit/:id', isLogged, async (req, res) => {
    const volcanoData = await Volcano.findById(req.params.id)
    res.render('volcano/edit', { title: 'Edit Announcement,', volcanoData });
});

volcanoController.post('/edit/:id', isLogged, async (req, res) => {
    const volcanoId= req.params.id;
    const volcanoData = req.body;
    const ownerId = req.user.id

    try {
        await volcanoService.edit(volcanoId, volcanoData, ownerId);

        res.redirect('/volcano/details/' + req.params.id)

    } catch (err) {
        console.log(err)
        res.render('volcano/edit', { error: getErrorMessage(err), volcanoData });
    }
});

// ----------- VOTE ------------
volcanoController.get('/vote/:id', isLogged, async (req, res) => {
    try {
        await volcanoService.vote(req.params.id, req.user.id)
        res.redirect(`/volcano/details/${req.params.id}`)
    } catch (error) {
        res.render('404', {error : getErrorMessage(error)})
    }
})

// - DELETE -
volcanoController.get('/delete/:id', isLogged, async (req, res) => {
    const volcanoId = req.params.id;
    try {
        await volcanoService.delete(volcanoId, res.locals.user.id);
        res.redirect('/volcano/catalog');
    } catch (error) {
        res.render('404', { error: getErrorMessage(error) });
    }
});

export default volcanoController;