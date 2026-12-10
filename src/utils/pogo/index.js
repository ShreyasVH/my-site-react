import {
    BASE_URL_POGO,
    GEM_MON_BY_NUMBER,
    GET_ALL_REGIONS,
    GET_ALL_TYPES,
    GET_ALL_POKEMONS,
    ADD_POKEMON,
    UPDATE_POKEMON,
    GET_FORM_BY_ID,
    UPDATE_FORM,
    CREATE_FORM,
    GET_FORMS_WITH_FILTER,
    GET_EVENT_BY_ID,
    UPDATE_EVENT,
    CREATE_EVENT, GET_EVENTS_WITH_FILTER,
    GET_MONS_WITH_FILTER
} from '../../constants';
import ApiHelper from '../apiHelper';

export default class PogoUtils {
    static getMonByNumber = number => {
        let url = BASE_URL_POGO + GEM_MON_BY_NUMBER.replace('{number}', number);
        return ApiHelper.get(url);
    };

    static getAllRegions = () => {
        let url = BASE_URL_POGO + GET_ALL_REGIONS;
        return ApiHelper.get(url);
    };

    static getAllPokemons = () => {
        let url = BASE_URL_POGO + GET_ALL_POKEMONS;
        return ApiHelper.get(url);
    };

    static update = (payload, number) => {
        let url = BASE_URL_POGO + UPDATE_POKEMON.replace('{number}', number);
        return ApiHelper.put(url, payload);
    }

    static add = (payload, number) => {
        let url = BASE_URL_POGO + ADD_POKEMON.replace('{number}', number);
        return ApiHelper.post(url, payload);
    }

    static getFormById = id => {
        let url = BASE_URL_POGO + GET_FORM_BY_ID.replace('{id}', id);
        return ApiHelper.get(url);
    }

    static updateForm = (payload, id) => {
        let url = BASE_URL_POGO + UPDATE_FORM.replace('{id}', id);
        return ApiHelper.put(url, payload);
    }

    static createForm = (payload) => {
        let url = BASE_URL_POGO + CREATE_FORM;
        return ApiHelper.post(url, payload);
    }

    static getFormsWithFilter = (payload) => {
        let url = BASE_URL_POGO + GET_FORMS_WITH_FILTER;
        return ApiHelper.post(url, payload);
    }

    static getEventId = id => {
        let url = BASE_URL_POGO + GET_EVENT_BY_ID.replace('{id}', id);
        return ApiHelper.get(url);
    }

    static createEvent = payload => {
        let url = BASE_URL_POGO + CREATE_EVENT;
        return ApiHelper.post(url, payload);
    }

    static updateEvent = (id, payload) => {
        let url = BASE_URL_POGO + UPDATE_EVENT.replace('{id}', id);
        return ApiHelper.put(url, payload);
    }

    static getEventsWithFilter = payload => {
        let url = BASE_URL_POGO + GET_EVENTS_WITH_FILTER;
        return ApiHelper.post(url, payload);
    }

    static getAllTypes = () => {
        let url = BASE_URL_POGO + GET_ALL_TYPES;
        return ApiHelper.get(url);
    };

    static getMonsWithFilter = (payload) => {
        let url = BASE_URL_POGO + GET_MONS_WITH_FILTER;
        return ApiHelper.post(url, payload);
    }
}