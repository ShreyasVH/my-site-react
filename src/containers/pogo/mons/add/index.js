import React, { Component } from 'react';

import AddCore from './core';

import PogoUtils from '../../../../utils/pogo';
import Utils from '../../../../utils';
import Context from '../../../../utils/context';

export default class Add extends Component {
    defaultState = {
        name: '',
        number: null,
        regionId: null,
        regionName: '',
        candyPokemonName: '',
        candyPokemonNumber: null,
        candiesToEvolve: 0
    };

    constructor(props) {
        super(props);
        this.state = {
            isLoaded: false
        };
        this.monNumber = Utils.getUrlParam('num');
    }



    async componentDidMount() {
        Context.showLoader();
        let state = this.defaultState;
        try {
            const regionsResponse = await PogoUtils.getAllRegions();
            state.regions = regionsResponse.data;

            const allPokemonsResponse = await PogoUtils.getAllPokemons();
            state.allPokemons = allPokemonsResponse.data.map(mon => ({
                id: mon.number,
                name: mon.name
            }));
        } catch (error) {
            console.log(error);
            Context.showNotify('Error while loading data.', 'error');
        }

        state.isLoaded = true;

        this.setState(state);

        Context.hideLoader();
    }

    handleSubmit = async event => {
        event.preventDefault();
        if (this.isFormValid()) {
            let payload = {
                name: this.state.name,
                number: this.state.number,
                regionId: this.state.regionId,
                candyPokemonNumber: this.state.candyPokemonNumber,
                candiesToEvolve: this.state.candiesToEvolve
            }

            Context.showLoader();

            const addPromise = PogoUtils.add(payload, this.monNumber);
            addPromise.then(apiResponse => {
                Context.hideLoader();
                Context.showNotify('Added Successfully', 'success');

                let updatedState = Utils.copyObject(this.defaultState);
                updatedState.regions = this.state.regions;
                updatedState.allPokemons = this.state.allPokemons.concat({
                    id: this.state.number,
                    name: this.state.name
                });
                this.setState(updatedState);
            }).catch(apiResponse => {
                Context.hideLoader();
                if (apiResponse.response) {
                    console.log(apiResponse.response.status);
                    console.log(apiResponse.response.data);
                }
                Context.showNotify('Failed to update. Please try again', 'error');
            });
        }
    };

    handleNumberChange = event => {
        let updatedState = Utils.copyObject(this.state);
        updatedState.number = event.target.value;
        this.setState(updatedState);
    };

    handleNameChange = event => {
        let updatedState = Utils.copyObject(this.state);
        updatedState.name = event.target.value;
        this.setState(updatedState);
    };

    handleCandyCountChange = event => {
        let updatedState = Utils.copyObject(this.state);

        updatedState.candiesToEvolve = event.target.value;
        this.setState(updatedState);
    };

    handleCandyPokemonSearch = event => {
        let keyword = event.target.value;
        let updatedState = Utils.copyObject(this.state);
        let candyPokemonSuggestions = [];
        if (keyword.length === 0) {
            updatedState.candyPokemonId = null;
            updatedState.candyPokemonName = '';
        } else if (keyword.length > 2) {
            candyPokemonSuggestions = this.state.allPokemons.filter(mon => (mon.name.toLowerCase().indexOf(keyword.toLowerCase()) !== -1));
        }

        updatedState.candyPokemonSuggestions = candyPokemonSuggestions;
        this.setState(updatedState);
    };

    handleRegionSelect = (id, name) => {
        this.setState({
            regionId: id,
            regionName: name
        });
    }

    handleCandyPokemonSelect = (id, name) => {
        this.setState({
            candyPokemonNumber: id,
            candyPokemonName: name,
            candyPokemonSuggestions: []
        });
    }

    isFormValid = () => {
        let isValid = this.validateName().isValid;
        isValid = (isValid && this.validateRegion().isValid);

        return isValid;
    };

    validateNumber = () => {
        let response = {
            isValid: true,
            message: ''
        };

        if (!this.state.number) {
            response.isValid = false;
            response.message = 'Number cannot be empty';
        }

        if (parseInt(this.state.number) <= 0) {
            response.isValid = false;
            response.message = 'Invalid number';
        }

        const existingNumbers = this.state.allPokemons.map(p => p.id);
        if (existingNumbers.includes(parseInt(this.state.number))) {
            response.isValid = false;
            response.message = 'Already Exists';
        }

        return response;
    };

    validateName = () => {
        let response = {
            isValid: true,
            message: ''
        };

        if (!this.state.name) {
            response.isValid = false;
            response.message = 'Name cannot be empty';
        }

        const existingNames = this.state.allPokemons.map(p => p.name.toLowerCase());
        if (existingNames.includes(this.state.name.toLowerCase())) {
            response.isValid = false;
            response.message = 'Already Exists';
        }

        return response;
    };

    validateRegion = () => {
        let response = {
            isValid: true,
            message: ''
        };

        if (!this.state.regionId) {
            response.isValid = false;
            response.message = 'Region cannot be empty';
        }

        return response;
    };

    renderPage = () => {
        if (this.state.isLoaded) {
            return (
                <AddCore
                    {...this.state}
                    onNameChange={this.handleNameChange}
                    onNumberChange={this.handleNumberChange}
                    onRegionSelect={this.handleRegionSelect}
                    onCandyCountChange={this.handleCandyCountChange}
                    onCandyPokemonSearch={this.handleCandyPokemonSearch}
                    onCandyPokemonSelect={this.handleCandyPokemonSelect}
                    onSubmit={this.handleSubmit}
                    isFormValid={this.isFormValid()}
                    validateName={this.validateName()}
                    validateNumber={this.validateNumber()}
                    validateRegion={this.validateRegion()}
                />
            );
        }
    }

    render () {
        return (
            <div>
                {this.renderPage()}
            </div>
        );
    }
}
