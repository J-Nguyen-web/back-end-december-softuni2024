import { Router } from 'express'
import { isGuest, isLogged } from '../middlewere/guards.js';
import { getErrorMessage } from '../util/errorsUtil.js';
import volcanoService from '../services/volcanoService.js';
import Volcano from '../models/Volcano.js';

const volcanoController = Router();

volcanoController.get('/catalog', async (req, res) => {
    const allVolcanoes = await volcanoService.getAll();
    res.render('volcano/catalog', { allVolcanoes });
});

volcanoController.get('/create', isLogged, (req, res) => {
    res.render('volcano/create');
})

volcanoController.post('/create', isLogged, async (req, res) => {
    const volcanoData = req.body;
    const ownerId = req.user.id

    try {
        await volcanoService.create(volcanoData, ownerId)
        res.redirect('/catalog');
    } catch (error) {
        res.render('volcano/create', { err: getErrorMessage(error), volcano: volcanoData })
    }
});

volcanoController.get('/details/:id', async (req, res) => {
        const volcanoId = req.params.id;

    try {        
        const volcano = await volcanoService.getById(volcanoId);
        // const isOwner = volcano.owner._id.toString() === req.user.id ;
        const isOwner = volcano.owner._id.equals(req.user?.id)

        const isVoted = volcano.voteList?.includes(req.user?.id);
        console.log(volcanoId)
        res.render('volcano/details', {volcano: volcano, volcanoId, isOwner, isVoted })
    } catch (error) {
        res.render('volcano/details', { err: getErrorMessage(error) })
    }
});

volcanoController.get('/edit/:id', isLogged, async (req, res) => {
    const volcanoData = await Volcano.findById(req.params.id)
    res.render('volcano/edit', { title: 'Edit Announcement,', volcanoData });
});

volcanoController.post('/edit/:id', isLogged, async (req, res) => {
    const volcano = req.body;
    const ownerId = req.user.id

    try {
        await volcanoService.edit(volcano, ownerId);

        res.redirect('volcano/details/' + req.params.id)

    } catch (err) {
        res.render('volcano/edit', { error: getErrorMessage(err), volcano: volcanoData });
    }
});

volcanoController.get('/vote/:id', isLogged, async (req, res) => {
    console.log('vote')
    try {
        console.log(req.params.id)
        console.log(req.user.id)
        await volcanoService.vote(req.params.id, req.user.id)
        res.redirect(`/volcano/details/${req.params.id}`)
    } catch (error) {
        console.log(error)
        console.log('error')
        res.render('404', {err : getErrorMessage(error)})
    }
})

volcanoController.get('/delete/:id', isLogged, async (req, res) => {
    const volcanoId = req.params.id;

    try {
        await volcanoService.delete(volcanoId, res.locals.user.id);
        res.redirect('/catalog');
    } catch (error) {
        res.render('404', { err: getErrorMessage(error) });
    }
});


export default volcanoController;